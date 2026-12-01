export type AromaCategory =
  | 'Aceites Esenciales'
  | 'Brumas de Ambiente'
  | 'Difusores'
  | 'Velas Botánicas'
  | 'Sets de Cata';

export type OlfactoryFamily =
  | 'Amaderado'
  | 'Cítrico'
  | 'Herbal'
  | 'Resinoso'
  | 'Verde';

export interface ProductVariant {
  id: string;
  label: string;
  volume: string;
  price: number;
  sku: string;
}

export interface AromaProduct {
  id: string;
  code: string;
  name: string;
  summary: string;
  category: AromaCategory;
  family: OlfactoryFamily;
  origin: string;
  extractionMethod: string;
  intensity: 'Suave' | 'Media' | 'Intensa';
  longevity: string;
  recommendedSpaces: string[];
  moodTags: ('Hogar' | 'Estudio' | 'Descanso' | 'Recepción')[];
  characterTag: 'fresco' | 'herbal' | 'calido';
  notes: {
    salida: string;
    corazon: string;
    fondo: string;
  };
  story: string;
  usage: string;
  image?: string;
  imageAlt: string;
  variants: ProductVariant[];
}

export const HERO_IMAGE =
  '/src/assets/images/hero_botanical_atelier_1796130609124.jpg';

export const AROMA_CATEGORIES: ('Todos' | AromaCategory)[] = [
  'Todos',
  'Aceites Esenciales',
  'Brumas de Ambiente',
  'Difusores',
  'Velas Botánicas',
  'Sets de Cata',
];

export const OLFACTORY_FAMILIES: ('Todas' | OlfactoryFamily)[] = [
  'Todas',
  'Amaderado',
  'Cítrico',
  'Herbal',
  'Resinoso',
  'Verde',
];

export const AROMA_PRODUCTS: AromaProduct[] = [
  {
    id: 'cedro-vetiver',
    code: 'N.º 01',
    name: 'Cedro del Atlas & Vetiver',
    summary: 'Cedro rojo seco, raíz de vetiver ahumada y musgo de roble',
    category: 'Aceites Esenciales',
    family: 'Amaderado',
    origin: 'Cordillera del Atlas, Marruecos',
    extractionMethod: 'Arrastre de vapor en alambique de cobre',
    intensity: 'Intensa',
    longevity: '6 a 8 horas en difusor ultrasónico',
    recommendedSpaces: ['Estudio', 'Biblioteca', 'Sala de estar'],
    moodTags: ['Estudio', 'Hogar'],
    characterTag: 'calido',
    notes: {
      salida: 'Pimienta negra molida, cáscara de nuez moscada',
      corazon: 'Madera de cedro rojo, aguja de pino silvestre',
      fondo: 'Raíz de vetiver de Haití, musgo de roble húmedo',
    },
    story:
      'Destilado lentamente durante catorce horas a baja presión para preservar las resinas profundas de la corteza de cedro envejecida y las raíces terrosas de vetiver.',
    usage:
      'Añadir de 4 a 6 gotas en difusor de cerámica con agua tibia o diluir al 2% en aceite portador vegetal.',
    image: '/src/assets/images/product_cedro_vetiver_1796130609513.jpg',
    imageAlt:
      'Frasco gotero de vidrio ámbar con aceite esencial de Cedro del Atlas y Vetiver sobre piedra travertino',
    variants: [
      {
        id: 'cv-15',
        label: 'Gotero 15 ml',
        volume: '15 ml',
        price: 38,
        sku: 'CB-01-15',
      },
      {
        id: 'cv-30',
        label: 'Frasco Atelier 30 ml',
        volume: '30 ml',
        price: 64,
        sku: 'CB-01-30',
      },
      {
        id: 'cv-100',
        label: 'Recarga 100 ml',
        volume: '100 ml',
        price: 158,
        sku: 'CB-01-100',
      },
    ],
  },
  {
    id: 'bergamota-neroli',
    code: 'N.º 02',
    name: 'Bergamota Verde & Neroli',
    summary: 'Piel de bergamota prensada en frío, flor de azahar y petitgrain',
    category: 'Aceites Esenciales',
    family: 'Cítrico',
    origin: 'Reggio Calabria, Italia',
    extractionMethod: 'Prensado en frío y destilación floral al vapor',
    intensity: 'Media',
    longevity: '4 a 5 horas de difusión luminosa',
    recommendedSpaces: ['Cocina', 'Recepción', 'Taller creativo'],
    moodTags: ['Recepción', 'Estudio'],
    characterTag: 'fresco',
    notes: {
      salida: 'Bergamota verde temprana, limón amargo de costa',
      corazon: 'Flor fresca de neroli, hojas tiernas de petitgrain',
      fondo: 'Almizcle vegetal blanco, madera clara de limonero',
    },
    story:
      'Captura la primera luz de la mañana en los huertos costeros mediante prensado mecánico sin calor, unido al delicado hidrodestilado de flores blancas de naranjo amargo.',
    usage:
      'Ideal para despejar espacios de trabajo por la mañana o perfumar textiles en el último ciclo de enjuague.',
    image: '/src/assets/images/product_bergamota_neroli_1796130610804.jpg',
    imageAlt:
      'Botella de vidrio esmerilado de esencia Bergamota Verde y Neroli acompañada de piel cítrica y flor de azahar',
    variants: [
      {
        id: 'bn-15',
        label: 'Gotero 15 ml',
        volume: '15 ml',
        price: 42,
        sku: 'CB-02-15',
      },
      {
        id: 'bn-50',
        label: 'Frasco Atelier 50 ml',
        volume: '50 ml',
        price: 92,
        sku: 'CB-02-50',
      },
    ],
  },
  {
    id: 'salvia-romero',
    code: 'N.º 03',
    name: 'Salvia Plateada & Romero',
    summary: 'Hojas de salvia seca, romero silvestre y brisa mineral de eucalipto',
    category: 'Brumas de Ambiente',
    family: 'Herbal',
    origin: 'Sierra de Gredos, España',
    extractionMethod: 'Maceración hidroalcohólica orgánica de 45 días',
    intensity: 'Media',
    longevity: '3 a 4 horas en ambiente y lino natural',
    recommendedSpaces: ['Dormitorio', 'Lencería', 'Sala de baño'],
    moodTags: ['Descanso', 'Hogar'],
    characterTag: 'herbal',
    notes: {
      salida: 'Hoja triturada de eucalipto azul, ralladura de lima',
      corazon: 'Salvia plateada de montaña, romero floral en espiga',
      fondo: 'Corteza de ciprés blanco, heno seco limpio',
    },
    story:
      'Formulada con hidrolato de manantial y aceites esenciales de cosecha mediterránea para renovar al instante el aire de habitaciones y cortinas de lino.',
    usage:
      'Pulverizar de 2 a 3 veces hacia el centro de la estancia o a 30 cm sobre ropa de cama y tapicerías naturales.',
    image: '/src/assets/images/product_salvia_romero_1796130611641.jpg',
    imageAlt:
      'Atomizador de vidrio verde oliva de bruma ambiental Salvia Plateada y Romero sobre losa travertino',
    variants: [
      {
        id: 'sr-100',
        label: 'Atomizador 100 ml',
        volume: '100 ml',
        price: 46,
        sku: 'CB-03-100',
      },
      {
        id: 'sr-200',
        label: 'Botella Botica 200 ml',
        volume: '200 ml',
        price: 74,
        sku: 'CB-03-200',
      },
    ],
  },
  {
    id: 'sandalo-incienso',
    code: 'N.º 04',
    name: 'Sándalo & Resina de Incienso',
    summary: 'Lágrimas de olíbano dorado, sándalo cremoso y mirra tostada',
    category: 'Difusores',
    family: 'Resinoso',
    origin: 'Dhofar, Omán & Mysore',
    extractionMethod: 'Extracción resinosa en frío y base vegetal sin alcohol',
    intensity: 'Intensa',
    longevity: '12 a 16 semanas de difusión continua',
    recommendedSpaces: ['Recibidor', 'Boutique', 'Salón principal'],
    moodTags: ['Recepción', 'Hogar'],
    characterTag: 'calido',
    notes: {
      salida: 'Resina pura de olíbano verde, cardamomo triturado',
      corazon: 'Mirra tibia, bálsamo de tolú y madera de gaiac',
      fondo: 'Sándalo australiano sustentable, ámbar seco mineral',
    },
    story:
      'Base oleosa de evaporación lenta sin disolventes volátiles, alojada en un recipiente artesanal de vidrio ahumado y travertino macizo con varillas de ratán negro.',
    usage:
      'Colocar las 7 varillas incluidas y girar cada diez días para modular la proyección aromática según la amplitud de la sala.',
    image: '/src/assets/images/product_sandalo_incienso_1796130611358.jpg',
    imageAlt:
      'Difusor de varillas negras en vidrio ahumado y piedra travertino con resinas de incienso',
    variants: [
      {
        id: 'si-250',
        label: 'Difusor Completo 250 ml',
        volume: '250 ml',
        price: 88,
        sku: 'CB-04-250',
      },
      {
        id: 'si-refill',
        label: 'Recarga + Varillas 250 ml',
        volume: '250 ml',
        price: 58,
        sku: 'CB-04-REF',
      },
    ],
  },
  {
    id: 'higo-cipres',
    code: 'N.º 05',
    name: 'Higo Silvestre & Ciprés',
    summary: 'Hoja verde partida, savia lechosa de higuera y ciprés mediterráneo',
    category: 'Velas Botánicas',
    family: 'Verde',
    origin: 'Valle del Empordà',
    extractionMethod: 'Vertido manual en cera vegetal de soja y colza',
    intensity: 'Media',
    longevity: '55 horas de combustión limpia',
    recommendedSpaces: ['Comedor', 'Sala de lectura', 'Terraza cubierta'],
    moodTags: ['Hogar', 'Descanso'],
    characterTag: 'fresco',
    notes: {
      salida: 'Tallo verde recién cortado, gálbano crujiente',
      corazon: 'Hoja de higuera al sol, pulpa suave de higo negro',
      fondo: 'Madera de ciprés tibio, corteza blanca y raíz de iris',
    },
    story:
      'Vertida en pequeños lotes dentro de vasos torneados en gres mate sin esmaltar, con mecha de algodón orgánico trenzado para una llama estable sin hollín.',
    usage:
      'Dejar arder entre 2 y 3 horas en el primer encendido hasta fundir toda la superficie y recortar la mecha a 5 mm antes de cada uso.',
    image: '/src/assets/images/product_higo_cipres_1796130612672.jpg',
    imageAlt:
      'Vela botánica artesanal de gres mate con cera oscura, hoja de higuera y rama de ciprés',
    variants: [
      {
        id: 'hc-226',
        label: 'Vaso Gres 226 g',
        volume: '226 g',
        price: 54,
        sku: 'CB-05-226',
      },
      {
        id: 'hc-450',
        label: 'Edición Doble Mecha 450 g',
        volume: '450 g',
        price: 96,
        sku: 'CB-05-450',
      },
    ],
  },
  {
    id: 'set-cata-botanica',
    code: 'N.º 06',
    name: 'Archivo Olfativo · Set de Cata',
    summary: 'Selección curada de nuestras 5 fórmulas insignia en formato ensayo',
    category: 'Sets de Cata',
    family: 'Herbal',
    origin: 'Estudio Casa Bruma',
    extractionMethod: 'Envasado en lotes numerados con tiras olfativas',
    intensity: 'Suave',
    longevity: 'Más de 60 pruebas de evaluación ambiental',
    recommendedSpaces: ['Proyectos de interiorismo', 'Regalo editorial', 'Pruebas en hogar'],
    moodTags: ['Recepción', 'Estudio', 'Hogar', 'Descanso'],
    characterTag: 'herbal',
    notes: {
      salida: 'Bergamota Verde · Higo Silvestre',
      corazon: 'Salvia Plateada · Romero de Montaña',
      fondo: 'Cedro del Atlas · Sándalo & Olíbano',
    },
    story:
      'Diseñado para arquitectos, hoteles boutique y coleccionistas que desean experimentar la evolución de cada esencia en su propia luz y espacio antes de elegir el formato definitivo.',
    usage:
      'Incluye 5 viales de vidrio ámbar de 5 ml, 15 tiras secantes de algodón sin blanquear y libreta técnica de notas.',
    imageAlt: 'Lámina botánica y set de cata olfativa con cinco esencias numeradas',
    variants: [
      {
        id: 'set-5x5',
        label: 'Estuche 5 × 5 ml',
        volume: '25 ml total',
        price: 52,
        sku: 'CB-06-SET',
      },
      {
        id: 'set-pro',
        label: 'Estuche Profesional 5 × 10 ml',
        volume: '50 ml total',
        price: 89,
        sku: 'CB-06-PRO',
      },
    ],
  },
];
