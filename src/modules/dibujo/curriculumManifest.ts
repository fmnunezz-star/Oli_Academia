/**
 * Lightweight manifest of active (non-empty) Oli Dibuja levels and lesson IDs
 * so the Academy Hub renders accurate level progress bars and star totals
 * without eagerly bundling 254 × 30 step instruction objects (~2.6 MB) on boot.
 *
 * Parity with `DRAWING_LEVELS` and `ALL_DRAWING_LESSONS` is enforced by `curriculum.test.ts`.
 */
export interface DrawingLevelManifestEntry {
  readonly id: string;
  readonly lessonIds: readonly string[];
}

export const ACTIVE_DRAWING_LEVEL_MANIFEST: readonly DrawingLevelManifestEntry[] = [
  {
    id: 'nivel-anime-caras',
    lessonIds: [
      'anime-rostro-frontal',
      'anime-ojos-brillantes',
      'anime-rostro-tres-cuartos',
      'anime-chico',
      'anime-perfil-lateral-dulce',
      'anime-ojos-felices-pestanas',
      'anime-rostro-lentes-redondos',
      'anime-ojo-galaxia',
      'anime-cara-mirando-arriba',
      'anime-chibi-carita-redonda',
      'anime-ojos-gato-brillantes',
      'anime-cara-pecas-gorra',
      'anime-perfil-trenza-flor'
    ]
  },
  {
    id: 'nivel-anime-expresiones',
    lessonIds: [
      'anime-sonrisa-picara',
      'anime-mirada-estrellitas',
      'anime-cara-sorpresa',
      'anime-guino-alegre',
      'anime-puchero-enojadito',
      'anime-sonrojo-timido',
      'anime-risa-carcajadas',
      'anime-dormilona-bostezando',
      'anime-emocion-genial',
      'anime-dudando-pensativa',
      'anime-guino-travieso',
      'anime-lagrimas-emocion',
      'anime-valiente-decidida'
    ]
  },
  {
    id: 'nivel-anime-pelos',
    lessonIds: [
      'anime-bob-viento',
      'anime-coletas-gemelas',
      'anime-pelo-largo-trenza',
      'anime-rodetes-dobles',
      'anime-cola-caballo-alta',
      'anime-ondas-largas-sirena',
      'anime-corte-hime',
      'anime-trenzas-laterales-gemelas',
      'anime-pixie-corto-moderno',
      'anime-medio-recogido-lazo',
      'anime-rulos-esponjosos',
      'anime-melena-bicolor-degradada',
      'anime-vincha-mechones-largos',
      'anime-coleta-baja-scrunchie'
    ]
  },
  {
    id: 'nivel-anime-cuerpo',
    lessonIds: [
      'anime-uniforme-paz',
      'anime-pose-salto',
      'anime-pose-sentada',
      'anime-pose-vestido',
      'anime-corriendo-mochila',
      'anime-saludando-paraguas',
      'anime-girando-vestido-largo',
      'anime-sentada-abrazando-rodillas',
      'anime-pose-magica-varita',
      'anime-chibi-saludando-feliz',
      'anime-caminando-bufanda',
      'anime-sentada-leyendo-libro',
      'anime-pose-deportiva-patines',
      'anime-heroina-capa-viento'
    ]
  },
  {
    id: 'nivel-anime-animales',
    lessonIds: [
      'anime-gatito',
      'anime-perrito-esponjoso',
      'anime-conejito-flores',
      'anime-chica-con-perrito',
      'anime-nutria-estrellita',
      'anime-zorrito-bufanda',
      'anime-shiba-feliz',
      'anime-panda-rojo-bambu',
      'anime-hamster-semilla',
      'anime-gatito-calico-dormilon',
      'anime-ciervito-flores',
      'anime-buho-gordito',
      'anime-alpaca-esponjosa',
      'anime-gatito-magico-alado'
    ]
  },
  {
    id: 'nivel-anime-ropa',
    lessonIds: [
      'anime-vestido-princesa-mono',
      'anime-uniforme-escolar-marinero',
      'anime-buzo-oversize-orejitas',
      'anime-conjunto-patinadora-estelar',
      'anime-kimono-pastel-cerezo',
      'anime-look-invierno-bufanda',
      'anime-jardinera-bolsillos-girasol',
      'anime-traje-chica-magica-alas',
      'anime-pijama-estrellas-pantuflas',
      'anime-vestido-gala-volados'
    ]
  },
  {
    id: 'nivel-anime-chibi',
    lessonIds: [
      'anime-chibi-saludo-sueter-celeste',
      'anime-chibi-taza-chocolate',
      'anime-chibi-dormida-nube',
      'anime-chibi-abrazando-osito',
      'anime-chibi-saltando-globos',
      'anime-chibi-pintora-pincel',
      'anime-chibi-barquito-papel',
      'anime-chibi-cocinera-cupcake',
      'anime-chibi-paraguas-gotitas',
      'anime-chibi-estrellita-voladora'
    ]
  },
  {
    id: 'nivel-anime-fantasia',
    lessonIds: [
      'anime-hada-bosque-alas-cristal',
      'anime-brujita-dulce-gatito',
      'anime-sirena-perlas-burbujas',
      'anime-unicornio-crin-arcoiris',
      'anime-espiritu-luna-creciente',
      'anime-dragon-bebe-nubes',
      'anime-hechicera-cristales-estrellas',
      'anime-kitsune-cola-flores',
      'anime-princesa-nieves-copos',
      'anime-guardiana-arcoiris-baculo'
    ]
  },
  {
    id: 'nivel-anime-objetos',
    lessonIds: [
      'anime-mochila-escolar-llavero',
      'anime-varita-magica-corazon-alado',
      'anime-cupcake-anime-frutilla',
      'anime-diario-secreto-candado',
      'anime-frasco-pocion-estrellitas',
      'anime-taza-te-nube-espuma',
      'anime-corona-flores-gemas',
      'anime-helado-triple-kawaii',
      'anime-auriculares-orejas-gato',
      'anime-caja-musica-bailarina'
    ]
  },
  {
    id: 'nivel-anime-escenas',
    lessonIds: [
      'anime-picnic-cerezos-anime',
      'anime-ventana-atardecer-gato',
      'anime-biblioteca-magica-madera',
      'anime-casita-arbol-farolitos',
      'anime-jardin-luciernagas-nocturno',
      'anime-pasteleria-pastel-esquina',
      'anime-playa-caracolas-olas',
      'anime-puente-lago-lotos',
      'anime-habitacion-acogedora-artista',
      'anime-mirador-mar-nubes'
    ]
  },
  {
    id: 'nivel-cuentos',
    lessonIds: [
      'cuentos-princesa-estrellas',
      'cuentos-gatito-corona',
      'cuentos-castillo-nubes',
      'cuentos-hada-flores',
      'cuentos-unicornio-cuento',
      'cuentos-princesa-gatito',
      'cuentos-princesa-luna',
      'cuentos-princesa-bailarina',
      'cuentos-princesa-arcoiris',
      'cuentos-princesa-flores',
      'cuentos-princesa-sol',
      'cuentos-princesa-lectura',
      'cuentos-princesa-conejito',
      'cuentos-princesa-te',
      'cuentos-princesa-sonadora'
    ]
  },
  {
    id: 'nivel-roblox-maniquies',
    lessonIds: [
      'roblox-maniqui-de-pie-frontal-clasica',
      'roblox-maniqui-saludando-con-la-mano',
      'roblox-maniqui-manos-en-la-cintura',
      'roblox-maniqui-vista-tres-cuartos-dulce',
      'roblox-maniqui-perfil-lateral-caminando',
      'roblox-maniqui-caminando-de-frente',
      'roblox-maniqui-sentada-en-el-piso',
      'roblox-maniqui-saltando-feliz',
      'roblox-maniqui-inclinada-y-curiosa',
      'roblox-maniqui-corriendo-de-lado'
    ]
  },
  {
    id: 'nivel-roblox-avatares',
    lessonIds: [
      'roblox-conejita-soft-rosa',
      'roblox-gato-punk-blanco-negro',
      'roblox-boina-celeste-invierno',
      'roblox-fresita-preppy-mono',
      'roblox-hada-pastel-estrellas',
      'roblox-gamer-pastel-auriculares',
      'roblox-estrella-y2k-denim',
      'roblox-osita-miel-otono',
      'roblox-sirena-lavanda-veraniega',
      'roblox-princesa-galaxia-corona'
    ]
  },
  {
    id: 'nivel-roblox-caras',
    lessonIds: [
      'roblox-cara-sonrisa-brillante',
      'roblox-cara-guino-gatito',
      'roblox-cara-puchero-tierno',
      'roblox-cara-sonrojo-timido',
      'roblox-cara-ojos-estrellitas',
      'roblox-cara-sorpresa-comica',
      'roblox-cara-dormilona-suave',
      'roblox-cara-lentes-redondos',
      'roblox-cara-gatito'
    ]
  },
  {
    id: 'nivel-roblox-peinados',
    lessonIds: [
      'roblox-peinado-coletas-gemelas-altas',
      'roblox-peinado-ondas-sirena-largas',
      'roblox-peinado-bob-corto-con-vincha',
      'roblox-peinado-rodetes-altos-espaciales',
      'roblox-peinado-trenzas-dobles-lazos',
      'roblox-peinado-pelo-bicolor-rosa-negro',
      'roblox-peinado-cola-de-caballo-larga',
      'roblox-peinado-rulos-esponjosos-pastel',
      'roblox-peinado-medio-recogido-mono',
      'roblox-peinado-flequillo-cortina-suave'
    ]
  },
  {
    id: 'nivel-roblox-ropa',
    lessonIds: [
      'roblox-outfit-buzo-oversize-pastel',
      'roblox-outfit-uniforme-escolar-tablas',
      'roblox-outfit-vestido-coquette-lazos',
      'roblox-outfit-conjunto-y2k-mariposas',
      'roblox-outfit-kimono-pastel-flores',
      'roblox-outfit-pijama-osito-celeste',
      'roblox-outfit-jardinera-denim-dulce',
      'roblox-outfit-tapado-invierno-bufanda',
      'roblox-outfit-vestido-ballet-tutu',
      'roblox-outfit-conjunto-deportivo-retro'
    ]
  },
  {
    id: 'nivel-roblox-accesorios',
    lessonIds: [
      'roblox-accesorio-orejas-conejo-lazos',
      'roblox-accesorio-auriculares-gatito-pastel',
      'roblox-accesorio-boina-francesa-corazon',
      'roblox-accesorio-mochila-osito-peluche',
      'roblox-accesorio-cartera-estrella-brillos',
      'roblox-accesorio-alas-hada-mariposa',
      'roblox-accesorio-gorro-rana-tierno',
      'roblox-accesorio-corona-cristal-lunas',
      'roblox-accesorio-anteojos-corazon-y2k',
      'roblox-accesorio-bolso-nube-arcoiris'
    ]
  },
  {
    id: 'nivel-roblox-chicos',
    lessonIds: [
      'roblox-chico-skater-gorra-tabla',
      'roblox-chico-gamer-hoodie-auriculares',
      'roblox-chico-soft-boy-cardigan',
      'roblox-chico-ninja-kawaii-bandana',
      'roblox-chico-astronauta-espacial-pastel',
      'roblox-chico-invierno-gorro-bufanda',
      'roblox-chico-y2k-campera-denim',
      'roblox-chico-principe-estelar-capa',
      'roblox-chico-gatito-streetwear-buzo',
      'roblox-chico-explorador-mochila-brujula'
    ]
  },
  {
    id: 'nivel-roblox-mascotas',
    lessonIds: [
      'roblox-mascota-shiba-sonriente-panuelo',
      'roblox-mascota-gatito-calico-cascabel',
      'roblox-mascota-conejito-nube-orejudo',
      'roblox-mascota-unicornio-bebe-arcoiris',
      'roblox-mascota-dragon-pastel-alitas',
      'roblox-mascota-panda-rojo-tierno',
      'roblox-mascota-axolotl-rosado-branquias',
      'roblox-mascota-corgi-corazon-pastel',
      'roblox-mascota-pinguino-gorrito-azul',
      'roblox-mascota-zorrito-nieve-bufanda'
    ]
  },
  {
    id: 'nivel-roblox-duos',
    lessonIds: [
      'roblox-duo-amigas-signo-paz',
      'roblox-duo-abrazo-mejores-amigas',
      'roblox-duo-compartiendo-paraguas-pastel',
      'roblox-duo-patinando-juntas-estrellas',
      'roblox-duo-tarde-lectura-cojines',
      'roblox-duo-salto-doble-alegre',
      'roblox-duo-paseo-con-mascotas',
      'roblox-duo-selfie-corazon-manos',
      'roblox-duo-pijamada-almohadas-nubes',
      'roblox-duo-picnic-helados-amigas'
    ]
  },
  {
    id: 'nivel-roblox-escenas',
    lessonIds: [
      'roblox-escena-casita-pastel-jardin',
      'roblox-escena-obby-colores-nubes',
      'roblox-escena-cuarto-gamer-pastel',
      'roblox-escena-cafe-gatitos-dulce',
      'roblox-escena-playa-soleada-palmeras',
      'roblox-escena-escuela-magica-estrellas',
      'roblox-escena-feria-rueda-gigante',
      'roblox-escena-heladeria-camion-pastel',
      'roblox-escena-parque-cerezo-puente',
      'roblox-escena-islas-flotantes-puentes'
    ]
  },
  {
    id: 'nivel-realismo-base',
    lessonIds: [
      'realismo-esfera-luz-sombra',
      'realismo-escala-tonal-hb-6b',
      'realismo-cubo-perspectiva',
      'realismo-cilindro-sombra',
      'realismo-cono-claroscuro',
      'realismo-pliegues-tela',
      'realismo-bodegon-formas',
      'realismo-cabeza-loomis-frontal',
      'realismo-mano-bloques',
      'realismo-masas-cabello'
    ]
  },
  {
    id: 'nivel-realismo-rasgos',
    lessonIds: [
      'realismo-ojo-frontal-detallado',
      'realismo-ojo-tres-cuartos',
      'realismo-nariz-frontal-planos',
      'realismo-nariz-tres-cuartos',
      'realismo-labios-entreabiertos',
      'realismo-labios-cerrados',
      'realismo-oreja-anatomica',
      'realismo-ceja-realista',
      'realismo-ojo-mirando-arriba'
    ]
  },
  {
    id: 'nivel-realismo-cabeza',
    lessonIds: [
      'realismo-loomis-tres-cuartos',
      'realismo-cabeza-mirando-arriba',
      'realismo-luz-rembrandt'
    ]
  }
];

export const ALL_DRAWING_LESSON_IDS: readonly string[] = ACTIVE_DRAWING_LEVEL_MANIFEST.flatMap(
  (level) => level.lessonIds
);

export const TOTAL_DRAWING_LESSONS: number = ALL_DRAWING_LESSON_IDS.length;
