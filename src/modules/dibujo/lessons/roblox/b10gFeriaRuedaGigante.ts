import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-feria-rueda-gigante';

/** Lección B10g: Feria con Rueda Gigante (30 micro-pasos) */
export const B10G_LESSON: DrawingLesson = {
  id: 'roblox-escena-feria-rueda-gigante',
  code: 'B10g',
  levelId: 'nivel-roblox-escenas',
  order: 96,
  title: 'Feria con Rueda Gigante',
  subtitle: 'Plaza flotante pastel con rueda gigante de góndolas arcoíris, puesto de pochoclo, banderines y amigas',
  emoji: '🎡',
  category: 'roblox-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 30,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Plaza flotante de la feria',
      instruction:
        'Con lápiz celeste suave dibujá un rombo grande para el suelo del parque y cerrá abajo la cuña de tierra y piedra de la isla flotante.',
      tip: 'Dejá bastante espacio arriba del rombo para ubicar la gran circunferencia de la rueda.',
      action: 'suave'
    },
    {
      title: 'Aros concéntricos de la rueda gigante',
      instruction:
        'En el centro superior trazá un círculo amplio para el aro externo, un segundo círculo menor adentro y un circulito pequeño para el eje central.',
      tip: 'Podés girar despacio el papel mientras bocetás el círculo para que salga más redondito.',
      action: 'suave'
    },
    {
      title: 'Soportes en A y base rectangular',
      instruction:
        'Desde el centro de la rueda bajá dos patas inclinadas formando una A y apoyalas sobre un rectángulo alargado en perspectiva detrás de la plaza.',
      tip: 'Las dos patas del frente y las de atrás deben abrirse iguales para dar estabilidad.',
      action: 'suave'
    },
    {
      title: 'Góndolas y puesto de pochoclo',
      instruction:
        'Ubicá cajitas redondeadas alrededor del aro para las cabinas de colores y a la derecha planteá la casilla con toldo inclinado del puesto de feria.',
      tip: 'Mantené el piso de cada cabina horizontal aunque la rueda esté girando.',
      action: 'suave'
    },
    {
      title: 'Postes de banderines y ramo de globos',
      instruction:
        'Levantá dos postes de madera a cada extremo de la plaza unidos por cuerdas colgantes y marcá un óvalo flotante a la izquierda para los globos.',
      tip: 'Esos banderines laterales enmarcan súper lindo la escena y guían la mirada hacia la rueda.',
      action: 'suave'
    },
    {
      title: 'Dos amigas Roblox paseando',
      instruction:
        'Adelante sobre la vereda trazá dos cabezas redondas con sus torsos chiquitos dejando lugar entre ambas para el globo rosa y el algodón de azúcar.',
      tip: 'Mantener ambas a la misma altura del piso hace que compartan la foto en primer plano.',
      action: 'suave'
    },
    {
      title: 'Parte alta de la rueda, rayos y cabinas',
      instruction:
        'Con grafito definí los aros dobles, los rayos saliendo parejos del eje y las cabinas superiores con techito curvo, baranda y ventanita abierta.',
      tip: 'Repartí los rayos como porciones de pizza para que la rueda quede bien equilibrada.',
      action: 'normal'
    },
    {
      title: 'Mitad baja, patas de soporte y podio',
      instruction:
        'Completá las góndolas de abajo, las patas firmes con grosor 3D, los rayos inferiores y el escalón de la base rectangular sobre el pasto.',
      tip: 'La cabina de más abajo queda asomando detrás de las patas para dar sensación de profundidad.',
      action: 'normal'
    },
    {
      title: 'Puesto de pochoclo y pizarrita sin texto',
      instruction:
        'Dibujá el toldo rayado festoneado, la máquina de pochoclo de vidrio, un vasito, la cajita en el mostrador y la pequeña pizarra con trazos abstractos.',
      tip: 'Dejá la pizarra sin palabras reales para respetar la limpieza visual del estilo.',
      action: 'normal'
    },
    {
      title: 'Banderines izquierdos, globos y pinito',
      instruction:
        'Armá los triángulos de colores colgando de las dos cuerdas izquierdas, seis globos redondos atados con un moñito y el pino chiquito cerca del poste.',
      tip: 'Alterná tamaños diminutos en el ramo de globos para que se vea natural y esponjoso.',
      action: 'normal'
    },
    {
      title: 'Banderines derechos y arbustos',
      instruction:
        'Completá los postes derechos con su tira de banderines triangulares, un pinito detrás del puesto y el arbusto redondeado del extremo.',
      tip: 'Curvá apenas las cuerdas hacia abajo para que se sienta la gravedad liviana del papel.',
      action: 'normal'
    },
    {
      title: 'Conejita soft con globo rosa',
      instruction:
        'Bocetá a nuestra amiga de orejas de conejo, dije de zanahoria, pollera con volados y guiño feliz sosteniendo el piolín de un globo rosa.',
      tip: 'Anotá el contraste entre su melena ondulada y el brazo fino extendido hacia el globo.',
      action: 'normal'
    },
    {
      title: 'Boina celeste con algodón de azúcar',
      instruction:
        'Al lado dibujá a la segunda amiga con su boina pastel con moño, lentes redondos, suéter celeste y una nube esponjosa de algodón de azúcar.',
      tip: 'Poner a ambas juntas con estilos distintos vuelve el diorama mucho más entrañable.',
      action: 'normal'
    },
    {
      title: 'Plaza empedrada y arbustos del frente',
      instruction:
        'Trazá las losas curvas y adoquines formando una cruz de caminitos bajo las amigas y sumá dos arbustos esponjosos en la esquina delantera.',
      tip: 'Respetá la dirección diagonal de los adoquines en paralelo a la isla.',
      action: 'normal'
    },
    {
      title: 'Corte de tierra con raíces y piedras',
      instruction:
        'Cerrá la base flotante con bordes de pasto colgando, vetas irregulares de tierra, piedras incrustadas y raíces finitas asomando hacia abajo.',
      tip: 'Dejá algunas raicillas muy finas para sumar el toque ilustrado de cuento.',
      action: 'normal'
    },
    {
      title: 'Matitas de pasto y repaso general',
      instruction:
        'Sumá los últimos mechoncitos verdes cerca del podio de la rueda y chequeá que ninguna cabina o poste quede torcido antes de entintar.',
      tip: 'Es el momento justo para afinar la simetría de los rayos de la rueda.',
      action: 'normal'
    },
    {
      title: 'Entintado superior de la rueda y góndolas',
      instruction:
        'Con microfibra negra repasá los dos aros superiores, el eje central, los rayos y las cabinas de arriba con sus ventanas y barrotes.',
      tip: 'Trazá primero las cabinas y después frená los rayos detrás para evitar cruces raros.',
      action: 'firme'
    },
    {
      title: 'Entintado inferior, patas y plataforma',
      instruction:
        'Pasá en limpio la parte baja de la rueda, las patas delanteras y traseras en A, la góndola inferior y la base escalonada.',
      tip: 'Un pulso constante en las líneas rectas de las patas hace que la estructura luzca sólida.',
      action: 'firme'
    },
    {
      title: 'Entintado del puesto y pizarra',
      instruction:
        'Definí las ondas del toldo rayado, el mostrador, la maquinita de pochoclo, el vaso y el marco de madera de la pizarra lateral.',
      tip: 'Usá trazos livianitos en los pochoclos dentro de la caja de vidrio.',
      action: 'firme'
    },
    {
      title: 'Entintado de banderines, globos y pinitos',
      instruction:
        'Entintá los cuatro postes de madera, las cuerdas finas con sus triángulos, el ramo de globos pastel y ambos pinitos.',
      tip: 'Variá apenas el grosor del borde para separar los postes del primer plano.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambas amigas Roblox',
      instruction:
        'Pasá en limpio a Conejita Soft y a Boina Celeste con sus detalles, la zanahoria, los lentes redondos, el globo y el algodón de azúcar.',
      tip: 'Dejá el contorno del algodón de azúcar bien suave con curvas diminutas.',
      action: 'firme'
    },
    {
      title: 'Entintado del empedrado y arbustos',
      instruction:
        'Repasá los adoquines claros de la plaza, los dos arbustos frontales y el césped que rodea los postes.',
      tip: 'Interrumpí el empedrado suavemente detrás de los zapatitos de las dos chicas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la roca y raíces finales',
      instruction:
        'Cerrá la tinta repasando el perímetro de la isla, las raíces delgadas y los bloques de piedra gris en el corte inferior.',
      tip: 'Controlá que no queden puntas sueltas sin cerrar en los postes ni en las raíces.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las guías celestes',
      instruction:
        'Borrá suavemente los círculos celestes de la rueda y el rombo guía con la goma blanca hasta dejar la feria impecable.',
      tip: 'Tené cuidado en la zona de los rayos para no doblar ni manchar el papel.',
      action: 'goma'
    },
    {
      title: 'Rueda rosa y góndolas arcoíris pastel',
      instruction:
        'Pintá la estructura de la rueda en rosa bebé suave y alterná las cabinas en coral, amarillo manteca, menta, lavanda, azul grisáceo y durazno.',
      tip: 'Dejá una rayita de luz crema en el borde de cada cabina para dar volumen redondeado.',
      action: 'color'
    },
    {
      title: 'Puesto a rayas y pochoclo tibio',
      instruction:
        'Alterná franjas rosa y crema en el toldo, pintá la base en crema y rosa, el pochoclo en manteca dorada y el marco de la pizarra en madera.',
      tip: 'Mantené el fondo de la pizarrita gris suave con apenas unas rayitas claras.',
      action: 'color'
    },
    {
      title: 'Banderines multicolores y globos',
      instruction:
        'Coloreá cada triángulo de banderín y el ramo de globos en toda la paleta pastel armonizando con la rueda, y pintá los postes en marrón cálido.',
      tip: 'Dejá un brillo diminuto blanco arriba a la izquierda de cada globo.',
      action: 'color'
    },
    {
      title: 'Color de las dos amigas de la feria',
      instruction:
        'Pintá a Conejita en rosa y blanco con su globo coral, y a Boina Celeste en azul pastel con suéter tejido, lentes y algodón rosa-celeste.',
      tip: 'Sus dos paletas se complementan divinamente frente a las losas neutras.',
      action: 'color'
    },
    {
      title: 'Empedrado cálido y pasto pastel',
      instruction:
        'Rellená los adoquines en beige y gris suave alternados, los arbustos y pinitos en verde salvia y todo el césped en verde claro luminoso.',
      tip: 'Un sombreadito tenue debajo de cada persona une sus pies con la plaza.',
      action: 'color'
    },
    {
      title: 'Corte de tierra y toque final de feria',
      instruction:
        'Completá la base flotante en tonos cacao, arena y piedras gris cálido, verificando que los brillos de las cabinas y los globos queden prolijos.',
      tip: 'Reforzar el tono bajo el borde de pasto hace que toda la feria resalte en 3D.',
      action: 'color'
    }
  ],
  strokes: []
};
