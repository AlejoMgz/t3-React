import SportsMotorsportsRoundedIcon from '@mui/icons-material/SportsMotorsportsRounded'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded'
import LocationCityRoundedIcon from '@mui/icons-material/LocationCityRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import BackpackRoundedIcon from '@mui/icons-material/BackpackRounded'

export const CATEGORY_META = {
  deportiva: {
    label: 'Deportivas',
    singular: 'Deportiva',
    description: 'Potencia, aerodinámica y ADN de circuito.',
    image: '/img/sport.jpg',
    color: '#ff5a1f',
    icon: SportsMotorsportsRoundedIcon,
  },
  urbana: {
    label: 'Urbanas',
    singular: 'Urbana',
    description: 'Ágiles, prácticas y listas para la ciudad.',
    image: '/img/urban.jpg',
    color: '#3fb6ff',
    icon: LocationCityRoundedIcon,
  },
  'alto-cc': {
    label: 'Alta cilindrada',
    singular: 'Alta cilindrada',
    description: 'Motores grandes para grandes recorridos.',
    image: '/img/high-cc.jpg',
    color: '#ffb020',
    icon: SpeedRoundedIcon,
  },
  'bajo-cc': {
    label: 'Baja cilindrada',
    singular: 'Baja cilindrada',
    description: 'Económicas, ligeras y fáciles de manejar.',
    image: '/img/low-cc.jpg',
    color: '#36d399',
    icon: TwoWheelerRoundedIcon,
  },
  repuesto: {
    label: 'Repuestos',
    singular: 'Repuesto',
    description: 'Componentes y mantenimiento confiable.',
    image: '/img/parts.jpg',
    color: '#b48cff',
    icon: SettingsRoundedIcon,
  },
  accesorio: {
    label: 'Accesorios',
    singular: 'Accesorio',
    description: 'Equipamiento y detalles para tu moto.',
    image: '/img/gear.jpg',
    color: '#ff7aa2',
    icon: BackpackRoundedIcon,
  },
}

export const CATEGORY_KEYS = Object.keys(CATEGORY_META)
export const BIKE_CATEGORIES = ['deportiva', 'urbana', 'alto-cc', 'bajo-cc']
export const PART_CATEGORIES = ['repuesto', 'accesorio']

export const CATEGORY_OPTIONS = CATEGORY_KEYS.map((key) => ({
  value: key,
  label: CATEGORY_META[key].label,
}))

export const CATALOG_FILTERS = [
  { value: 'todas', label: 'Todas' },
  ...BIKE_CATEGORIES.map((key) => ({ value: key, label: CATEGORY_META[key].label })),
  ...PART_CATEGORIES.map((key) => ({ value: key, label: CATEGORY_META[key].label })),
]

export const FALLBACK_PRODUCTS = [
  {
    id: 'fallback-r1',
    name: 'Yamaha YZF-R1',
    brand: 'Yamaha',
    category: 'deportiva',
    price: 89990000,
    cc: 998,
    year: 2025,
    stock: 2,
    image: '/img/r1.jpg',
    description:
      'La superdeportiva de referencia de Yamaha: motor crossplane de 998 cc, electrónica de pista y ADN directo del Mundial de Superbikes.',
    featured: true,
  },
  {
    id: 'fallback-panigale',
    name: 'Ducati Panigale V4 S',
    brand: 'Ducati',
    category: 'deportiva',
    price: 169900000,
    cc: 1103,
    year: 2025,
    stock: 1,
    image: '/img/panigale.jpg',
    description:
      'V4 Desmosedici Stradale, suspensión Öhlins electrónica y aerodinámica de competición. Una obra de arte italiana para el asfalto.',
    featured: true,
  },
  {
    id: 'fallback-cbr500r',
    name: 'Honda CBR500R',
    brand: 'Honda',
    category: 'deportiva',
    price: 36900000,
    cc: 471,
    year: 2025,
    stock: 4,
    image: '/img/cbr500r.jpg',
    description:
      'El equilibrio perfecto entre deportividad y uso diario. Bicilíndrico suave, posición cómoda y diseño inspirado en la CBR1000RR.',
    featured: false,
  },
  {
    id: 'fallback-mt07',
    name: 'Yamaha MT-07',
    brand: 'Yamaha',
    category: 'urbana',
    price: 39900000,
    cc: 689,
    year: 2024,
    stock: 5,
    image: '/img/mt07.jpg',
    description:
      'Naked urbana con motor CP2 de 689 cc: torque inmediato, peso contenido y una ergonomía ideal para la ciudad y la carretera.',
    featured: true,
  },
  {
    id: 'fallback-mt09',
    name: 'Yamaha MT-09',
    brand: 'Yamaha',
    category: 'urbana',
    price: 47900000,
    cc: 890,
    year: 2024,
    stock: 4,
    image: '/img/mt09.jpg',
    description:
      'La naked de tres cilindros que marca el ritmo: motor CP3 de 890 cc, chasis ligero y electrónica derivada de la R1 para dominar la ciudad.',
    featured: true,
  },
  {
    id: 'fallback-hunter',
    name: 'Royal Enfield Hunter 350',
    brand: 'Royal Enfield',
    category: 'urbana',
    price: 17900000,
    cc: 349,
    year: 2025,
    stock: 7,
    image: '/img/hunter350.png',
    description:
      'Estilo retro, tamaño compacto y un motor monocilíndrico fácil de manejar. La puerta de entrada perfecta al mundo motero.',
    featured: true,
  },
  {
    id: 'fallback-cb125',
    name: 'Honda CB125F',
    brand: 'Honda',
    category: 'bajo-cc',
    price: 7490000,
    cc: 124,
    year: 2025,
    stock: 12,
    image: '/img/cb125f.jpg',
    description:
      'La moto de trabajo y movilidad por excelencia: bajo consumo, mantenimiento económico y una confiabilidad probada.',
    featured: true,
  },
  {
    id: 'fallback-ninja400',
    name: 'Kawasaki Ninja 400',
    brand: 'Kawasaki',
    category: 'bajo-cc',
    price: 30900000,
    cc: 399,
    year: 2024,
    stock: 3,
    image: '/img/ninja400.jpg',
    description:
      'Deportiva de entrada con ADN Ninja. Chasis ligero, embrague asistido y una puesta a punto que invita a aprender rápido.',
    featured: false,
  },
  {
    id: 'fallback-superduke',
    name: 'KTM 1290 Super Duke R',
    brand: 'KTM',
    category: 'alto-cc',
    price: 109900000,
    cc: 1301,
    year: 2024,
    stock: 2,
    image: '/img/superduke.jpg',
    description:
      'La Bestia: V-twin de 1301 cc, 180 hp y una relación peso-potencia que redefine lo que significa una naked de alto cilindraje.',
    featured: true,
  },
  {
    id: 'fallback-gs',
    name: 'BMW R 1250 GS Trophy',
    brand: 'BMW Motorrad',
    category: 'alto-cc',
    price: 124900000,
    cc: 1254,
    year: 2024,
    stock: 2,
    image: '/img/bmwgs.jpg',
    description:
      'La aventurera definitiva. Boxer de 1254 cc, autonomía extendida y capacidades off-road para cruzar continentes.',
    featured: true,
  },
  {
    id: 'fallback-xtz125',
    name: 'Yamaha XTZ 125',
    brand: 'Yamaha',
    category: 'bajo-cc',
    price: 9490000,
    cc: 124,
    year: 2025,
    stock: 6,
    image: '/img/xtz125.jpg',
    description:
      'Doble propósito ligera para el día a día y caminos destapados. Suspensión de mayor recorrido y consumo contenido.',
    featured: false,
  },
  {
    id: 'fallback-kit',
    name: 'Kit de arrastre 520',
    brand: 'Vortex',
    category: 'repuesto',
    price: 289000,
    cc: null,
    year: null,
    stock: 20,
    image: '/img/chain.jpg',
    description:
      'Kit completo de cadena, piñón y corona reforzados para motos de media cilindrada. Incluye eslabón de unión y guía de mantenimiento.',
    featured: true,
  },
  {
    id: 'fallback-pastillas',
    name: 'Pastillas de freno sinterizadas',
    brand: 'Brembo',
    category: 'repuesto',
    price: 189000,
    cc: null,
    year: null,
    stock: 8,
    image: '/img/brakepads.jpg',
    description:
      'Compuesto sinterizado de alto rendimiento con excelente mordida en caliente y resistencia al fading en uso deportivo.',
    featured: false,
  },
  {
    id: 'fallback-aceite',
    name: 'Aceite sintético 10W-40 4T',
    brand: 'Motul',
    category: 'repuesto',
    price: 89000,
    cc: null,
    year: null,
    stock: 40,
    image: '/img/oil.jpg',
    description:
      'Lubricante 100% sintético para motores de cuatro tiempos. Protección superior y estabilidad térmica en tráfico y carretera.',
    featured: false,
  },
  {
    id: 'fallback-casco',
    name: 'Casco integral Race Carbon',
    brand: 'Shoei',
    category: 'accesorio',
    price: 1890000,
    cc: null,
    year: null,
    stock: 4,
    image: '/img/helmet.jpg',
    description:
      'Casco integral con calota de carbono, certificación ECE 22.06, ventilación optimizada y pantalla Pinlock incluida.',
    featured: true,
  },
  {
    id: 'fallback-guantes',
    name: 'Guantes de cuero Pro',
    brand: 'Dainese',
    category: 'accesorio',
    price: 349000,
    cc: null,
    year: null,
    stock: 10,
    image: '/img/gloves.jpg',
    description:
      'Guantes de cuero con protecciones rígidas en nudillos, refuerzos en palma y ventilación para climas cálidos.',
    featured: false,
  },
  {
    id: 'fallback-maletero',
    name: 'Maletero touring 45L',
    brand: 'Givi',
    category: 'accesorio',
    price: 899000,
    cc: null,
    year: null,
    stock: 3,
    image: '/img/topcase.jpg',
    description:
      'Baúl trasero de 45 litros con cierre de llave, capacidad para dos cascos integrales y base de anclaje universal.',
    featured: false,
  },
]
