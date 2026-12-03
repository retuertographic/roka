/**
 * Catálogo de soportes publicitarios: 8 colecciones y todos sus modelos, con las mismas
 * tarifas que el catálogo de origen. Importes en céntimos, sin IGIC.
 */
import type { SupportCollection, SupportModel } from "./types"

export const SOPORTES_ROUTE = "/soportes-publicitarios"
export const collectionRoute = (slug: string) => `${SOPORTES_ROUTE}/coleccion/${slug}`
export const modelRoute = (slug: string) => `${SOPORTES_ROUTE}/${slug}`

const IMG = "/catalogo/soportes"

export const LANDING = {
  meta: {
    title: "Soportes publicitarios en Tenerife",
    description:
      "Banderas, roll-ups, photocalls, carpas, cartón pluma, imantados, lonas y pósteres personalizados en Tenerife y Canarias. Compara modelos, tamaños y precios y pide tu soporte con impresión personalizada.",
  },
  eyebrow: "Roka Creativa · Tenerife y Canarias",
  title: "Tu marca.",
  em: "En el lugar adecuado.",
  intro: "Banderas, roll-ups, photocalls y mucho más. Elige tu soporte y hazte ver.",
  note: "Imágenes orientativas. Personalizamos cada producto con tu diseño.",
  help: {
    title: "¿Te ayudamos a elegir?",
    text: "Cuéntanos qué necesitas y para cuándo.",
    href: "/#contacto",
    action: "Consultar mi proyecto",
  },
}

export const collections: SupportCollection[] = [
  {
    slug: "banderas",
    name: "Banderas",
    detail: "Vela y gota · 4 tamaños",
    description: "Banderas personalizadas para dar visibilidad a tu marca.",
    image: `${IMG}/coleccion-banderas.webp`,
    alt: "Banderas publicitarias personalizadas de tipo vela y gota",
    page: {
      title: "Banderas",
      em: " personalizadas.",
      intro: "Banderas personalizadas para dar visibilidad a tu marca. Elige el formato que necesitas.",
      meta: {
        title: "Banderas personalizadas en Tenerife",
        description:
          "Banderas vela y gota personalizadas en 4 tamaños, con conjunto completo o solo tela. Precios para Tenerife y Canarias.",
      },
      models: ["vela", "gota"],
    },
  },
  {
    slug: "rollups",
    name: "Roll-ups",
    detail: "4 medidas · De 85 a 150 cm",
    description: "Expositores enrollables con impresión a todo color y bolsa.",
    image: `${IMG}/coleccion-rollups.webp`,
    alt: "Roll-ups publicitarios enrollables con gráfica impresa",
    page: {
      title: "Roll-ups",
      em: " personalizados.",
      intro: "Expositores enrollables con impresión a todo color y bolsa. Elige el formato que necesitas.",
      meta: {
        title: "Roll-ups personalizados en Tenerife",
        description:
          "Roll-ups de 85, 100, 120 y 150 cm de ancho con impresión a todo color y bolsa de transporte. Descuentos por cantidad.",
      },
      models: ["roll-up-85x200", "roll-up-100x200", "roll-up-120x200", "roll-up-150x200"],
    },
  },
  {
    slug: "photocalls",
    name: "Photocalls",
    detail: "4 formatos · S, M, L y XL",
    description: "Fondos textiles personalizados para eventos y presentaciones.",
    image: `${IMG}/coleccion-photocalls.webp`,
    alt: "Photocalls textiles personalizados para eventos",
    page: {
      title: "Photocalls",
      em: " personalizados.",
      intro: "Fondos textiles personalizados para eventos y presentaciones. Elige el formato que necesitas.",
      meta: {
        title: "Photocalls personalizados en Tenerife",
        description:
          "Photocalls con estructura de aluminio plegable, gráfica textil impresa y bolsa. Formatos S, M, L y XL para eventos en Tenerife.",
      },
      models: ["photocall-3x3", "photocall-3x4", "photocall-3x5", "photocall-3x6"],
    },
  },
  {
    slug: "carpas",
    name: "Carpas",
    detail: "3 medidas · Techo personalizado",
    description: "Carpas plegables con estructura, impresión y bolsa con ruedas.",
    image: `${IMG}/coleccion-carpas.webp`,
    alt: "Carpas plegables con techo impreso personalizado",
    page: {
      title: "Carpas",
      em: " personalizadas.",
      intro: "Carpas plegables con estructura, impresión y bolsa con ruedas. Elige el formato que necesitas.",
      meta: {
        title: "Carpas personalizadas en Tenerife",
        description:
          "Carpas plegables de 3 × 3, 3 × 4,5 y 3 × 6 m con techo impreso, estructura de aluminio y bolsa con ruedas.",
      },
      models: ["carpa-3x3", "carpa-3x4-5", "carpa-3x6"],
    },
  },
  {
    slug: "carton-pluma",
    name: "Cartón pluma",
    detail: "5 o 10 mm · A medida",
    description: "Paneles ligeros con tu diseño impreso a todo color.",
    image: `${IMG}/coleccion-carton-pluma.webp`,
    alt: "Paneles de cartón pluma impresos a todo color",
    model: "carton-pluma",
  },
  {
    slug: "imantados",
    name: "Imantados",
    detail: "A medida · Mate o brillo",
    description: "Tu marca sobre superficies metálicas compatibles.",
    image: `${IMG}/coleccion-imantados.webp`,
    alt: "Láminas imantadas impresas para superficies metálicas",
    model: "imantado-impreso",
  },
  {
    slug: "lonas",
    name: "Lonas",
    detail: "510 g/m² · Ollados incluidos",
    description: "Lonas a medida con impresión UV a todo color.",
    image: `${IMG}/coleccion-lonas.webp`,
    alt: "Lonas publicitarias impresas con ollados",
    model: "lona-impresa",
  },
  {
    slug: "posters",
    name: "Pósteres",
    detail: "Papel 150 g/m² · A medida",
    description: "Carteles personalizados con impresión a todo color.",
    image: `${IMG}/coleccion-posters.webp`,
    alt: "Pósteres impresos a todo color",
    model: "poster-impreso",
  },
]

const flagCard = (slug: string, name: string) => ({
  detail: "4 tamaños · S, M, L y XL",
  description: "Conjunto completo con impresión. También disponible solo tela.",
  image: `${IMG}/bandera-${slug}.webp`,
  alt: `${name} personalizada con estructura y base`,
})

const ROLLUP_META = (w: number) => ({
  title: `Roll-up ${w} × 200 cm personalizado en Tenerife`,
  description:
    "Roll-up portátil de aluminio con mecanismo enrollable y gráfica en tejido Oxford de 200 g/m², sublimado a todo color. Incluye bolsa de transporte.",
})
const rollupCard = (w: number) => ({
  detail: "Oxford 200 g/m² · Bolsa incluida",
  description: "Estructura enrollable de aluminio con gráfica a todo color.",
  image: `${IMG}/rollup-${w}.webp`,
  alt: `Roll-up de ${w} × 200 cm con estructura de aluminio y gráfica impresa`,
})

const PHOTOCALL_DESCRIPTION =
  "Photocall con estructura de aluminio plegable e impresión en poliéster textil de 210 g/m². Pack completo con bolsa de transporte de nylon."
const photocallCard = (size: string, w: number) => ({
  detail: `${w} × 226 cm · Pack completo`,
  description: "Estructura plegable, gráfica textil de 210 g/m² y bolsa.",
  image: `${IMG}/photocall-${size.toLowerCase()}.webp`,
  alt: `Photocall ${size} con estructura plegable y gráfica impresa`,
})

const TENT_DESCRIPTION =
  "Carpa personalizada con estructura plegable de aluminio de perfil hexagonal de 40 mm, techo impreso en poliéster impermeable de 260 g/m² y bolsa de nylon con ruedas."
const tentCard = (size: string, image: string) => ({
  detail: "Aluminio · Techo impermeable",
  description: "Estructura, techo personalizado y bolsa con ruedas.",
  image: `${IMG}/carpa-${image}.webp`,
  alt: `Carpa plegable de ${size} con techo impreso personalizado`,
})

const areaCard = (collection: string, detail: string, description: string, alt: string) => ({
  detail,
  description,
  image: `${IMG}/coleccion-${collection}.webp`,
  alt,
})

const vela: SupportModel = {
  slug: "vela",
  name: "Bandera Vela",
  collection: "banderas",
  kind: "flag",
  meta: {
    title: "Bandera Vela personalizada en Tenerife",
    description:
      "Elige tu bandera vela en tamaños S, M, L y XL. Conjunto completo con base o solo tela. Precios para Tenerife y Canarias.",
  },
  card: flagCard("vela", "Bandera vela"),
  product: {
    slug: "vela",
    name: "Bandera Vela",
    line: "Tu marca, con el viento a favor.",
    sizes: [
      {
        id: "S",
        width: 60,
        height: 190,
        mounted: 235,
        complete: 11925,
        fabric: 5865,
        tiers: [
          { min: 1, complete: 11925, fabric: 5865 },
          { min: 2, complete: 11567, fabric: 5689 },
          { min: 3, complete: 11210, fabric: 5513 },
          { min: 5, complete: 10852, fabric: 5337 },
          { min: 10, complete: 10494, fabric: 5161 },
        ],
      },
      {
        id: "M",
        width: 70,
        height: 280,
        mounted: 345,
        complete: 13275,
        fabric: 6880,
        tiers: [
          { min: 1, complete: 13275, fabric: 6880 },
          { min: 2, complete: 12877, fabric: 6674 },
          { min: 3, complete: 12479, fabric: 6467 },
          { min: 5, complete: 12080, fabric: 6261 },
          { min: 10, complete: 11682, fabric: 6054 },
        ],
      },
      {
        id: "L",
        width: 70,
        height: 340,
        mounted: 400,
        complete: 15000,
        fabric: 7900,
        tiers: [
          { min: 1, complete: 15000, fabric: 7900 },
          { min: 2, complete: 14550, fabric: 7663 },
          { min: 3, complete: 14100, fabric: 7426 },
          { min: 5, complete: 13650, fabric: 7189 },
          { min: 10, complete: 13200, fabric: 6952 },
        ],
      },
      {
        id: "XL",
        width: 70,
        height: 410,
        mounted: 520,
        complete: 17750,
        fabric: 9200,
        tiers: [
          { min: 1, complete: 17750, fabric: 9200 },
          { min: 2, complete: 17218, fabric: 8924 },
          { min: 3, complete: 16685, fabric: 8648 },
          { min: 5, complete: 16153, fabric: 8372 },
          { min: 10, complete: 15620, fabric: 8096 },
        ],
      },
    ],
  },
}

const gota: SupportModel = {
  slug: "gota",
  name: "Bandera Gota",
  collection: "banderas",
  kind: "flag",
  meta: {
    title: "Bandera Gota personalizada en Tenerife",
    description:
      "Elige tu bandera gota en tamaños S, M, L y XL. Conjunto completo con base o solo tela. Precios para Tenerife y Canarias.",
  },
  card: flagCard("gota", "Bandera gota"),
  product: {
    slug: "gota",
    name: "Bandera Gota",
    line: "Una forma distinta de hacerse ver.",
    sizes: [
      { id: "S", width: 80, height: 160, mounted: 205, complete: 11000, fabric: 5060 },
      { id: "M", width: 85, height: 260, mounted: 335, complete: 12540, fabric: 7040 },
      { id: "L", width: 95, height: 290, mounted: 390, complete: 13860, fabric: 7920 },
      { id: "XL", width: 115, height: 350, mounted: 480, complete: 15950, fabric: 9020 },
    ],
  },
}

const rollup = (width: number, prices: number[]): SupportModel => ({
  slug: `roll-up-${width}x200`,
  name: `Roll-up ${width} × 200 cm`,
  collection: "rollups",
  kind: "rollup",
  meta: ROLLUP_META(width),
  card: rollupCard(width),
  product: { slug: `roll-up-${width}x200`, name: `Roll-up ${width} × 200 cm`, width, height: 200, prices },
})

const photocall = (cols: number, size: string, width: number, unit: number | null): SupportModel => ({
  slug: `photocall-3x${cols}`,
  name: `Photocall 3 × ${cols}`,
  collection: "photocalls",
  kind: "photocall",
  meta: { title: `Photocall 3 × ${cols} personalizado en Tenerife`, description: PHOTOCALL_DESCRIPTION },
  card: photocallCard(size, width),
  product: {
    slug: `photocall-3x${cols}`,
    name: `Photocall 3 × ${cols}`,
    size,
    modules: `3 × ${cols}`,
    width,
    height: 226,
    unit,
  },
})

const tent = (slug: string, size: string, image: string, unit: number): SupportModel => ({
  slug,
  name: `Carpa ${size}`,
  collection: "carpas",
  kind: "tent",
  meta: { title: `Carpa ${size} personalizada en Tenerife`, description: TENT_DESCRIPTION },
  card: tentCard(size, image),
  product: { slug, name: `Carpa ${size}`, size, unit },
})

export const models: SupportModel[] = [
  vela,
  gota,
  rollup(85, [9600, 9120, 8640, 8160, 7680]),
  rollup(100, [11400, 10830, 10260, 9690, 9120]),
  rollup(120, [14430, 13709, 12987, 12266, 11544]),
  rollup(150, [18280, 17366, 16452, 15538, 14624]),
  photocall(3, "S", 226, 34450),
  photocall(4, "M", 300, null),
  photocall(5, "L", 373, null),
  photocall(6, "XL", 445, null),
  tent("carpa-3x3", "3 × 3 m", "3x3", 50700),
  tent("carpa-3x4-5", "3 × 4,5 m", "3x45", 69420),
  tent("carpa-3x6", "3 × 6 m", "3x6", 92690),
  {
    slug: "carton-pluma",
    name: "Cartón pluma impreso a medida",
    collection: "carton-pluma",
    kind: "area",
    area: "foam",
    meta: {
      title: "Cartón pluma impreso a medida en Tenerife",
      description:
        "Cartón pluma de 5 o 10 mm a medida, con vinilo impreso a todo color aplicado a una cara. Elige mate o brillo y calcula tu precio completo.",
    },
    card: areaCard("carton-pluma", "5 o 10 mm · A medida", "Paneles ligeros con tu diseño impreso a todo color.", "Paneles de cartón pluma impresos"),
  },
  {
    slug: "imantado-impreso",
    name: "Imantado impreso a medida",
    collection: "imantados",
    kind: "area",
    area: "magnet",
    meta: {
      title: "Imantado impreso a medida en Tenerife",
      description:
        "Lámina imantada de 0,5 mm a medida con vinilo impreso a todo color aplicado a una cara. Acabado mate o brillo para superficies metálicas compatibles.",
    },
    card: areaCard("imantados", "A medida · Mate o brillo", "Tu marca sobre superficies metálicas compatibles.", "Láminas imantadas impresas"),
  },
  {
    slug: "lona-impresa",
    name: "Lona impresa con ollados",
    collection: "lonas",
    kind: "area",
    area: "banner",
    meta: {
      title: "Lona impresa con ollados en Tenerife",
      description:
        "Lona fundida de 510 g/m² a medida, con impresión UV digital a todo color y ollados incluidos. Calcula el precio según tus medidas y cantidad.",
    },
    card: areaCard("lonas", "510 g/m² · Ollados incluidos", "Lonas a medida con impresión UV a todo color.", "Lonas impresas con ollados"),
  },
  {
    slug: "poster-impreso",
    name: "Póster impreso a medida",
    collection: "posters",
    kind: "area",
    area: "poster",
    meta: {
      title: "Póster impreso a medida en Tenerife",
      description:
        "Póster en papel de 150 g/m² a medida, con impresión UV digital a todo color incluida. Calcula el precio según tus medidas y cantidad.",
    },
    card: areaCard("posters", "Papel 150 g/m² · A medida", "Carteles personalizados con impresión a todo color.", "Pósteres impresos a todo color"),
  },
]

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug)
export const getModel = (slug: string) => models.find((m) => m.slug === slug)

/** Colecciones con página propia (las demás enlazan directamente con su calculadora). */
export const collectionPages = collections.filter(
  (c): c is SupportCollection & { page: NonNullable<SupportCollection["page"]> } => !!c.page
)

export const collectionHref = (c: SupportCollection) =>
  c.model ? modelRoute(c.model) : collectionRoute(c.slug)

/** Modelos de la misma familia (para los selectores de tamaño). */
export const siblingsOf = (model: SupportModel) => models.filter((m) => m.collection === model.collection)
