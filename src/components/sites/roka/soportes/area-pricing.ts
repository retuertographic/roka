/**
 * Calculadoras por superficie (cartón pluma, imantado, lona y póster): el precio es la
 * superficie total (m²) por la tarifa del tramo de superficie. Importes en céntimos, sin IGIC.
 */
import { formatCents, formatNumber } from "@/lib/contact"
import { closingLines, type DesignChoice } from "./pricing"
import type { AreaKind } from "./types"

/** Tramos de superficie total (m², desde) y tarifa en céntimos por m². */
type RateTable = { from: number[]; rate: number[] }

export type AreaOptions = { thickness: number; finish: string }

const UV_PRINT: RateTable = {
  from: [0, 0.3, 0.61, 1, 3, 6, 10, 20, 40],
  rate: [6000, 3600, 3000, 2400, 2100, 1980, 1860, 1740, 1620],
}
const FOAM_BOARD: Record<number, RateTable> = {
  5: { from: [0, 0.1, 0.3, 0.6, 1, 3, 6, 10], rate: [4000, 2800, 2400, 2000, 1600, 1400, 1320, 1240] },
  10: { from: [0, 0.1, 0.3, 0.6, 1, 3, 6, 10], rate: [5500, 3850, 3300, 2750, 2200, 1925, 1815, 1705] },
}
const MAGNET_SHEET: RateTable = {
  from: [0, 0.1, 0.3, 0.61, 1, 3, 6, 10, 20],
  rate: [9000, 6300, 5400, 4500, 3600, 3150, 2970, 2790, 2610],
}
const BANNER: RateTable = {
  from: [0, 0.3, 0.61, 1, 3, 6, 10, 20],
  rate: [7500, 4500, 3750, 3000, 2625, 2475, 2325, 2175],
}
const POSTER: RateTable = {
  from: [0, 0.3, 0.61, 1, 3, 6, 10, 20],
  rate: [5000, 3000, 2500, 2000, 1750, 1650, 1550, 1450],
}

/** Medida válida: desde 1 cm, con un decimal como máximo. */
export const validMeasure = (v: number) =>
  Number.isFinite(v) &&
  v >= 1 &&
  Number.isSafeInteger(Math.round(v * 10)) &&
  Math.abs(v * 10 - Math.round(v * 10)) < 1e-6

export function areaPrice(width: number, height: number, quantity: number, tables: RateTable[]) {
  if (!Number.isSafeInteger(quantity) || quantity < 1) return null
  if (![width, height].every(validMeasure)) return null
  // Superficie en (mm)²: 1e6 = 1 m²
  const area = Math.round(width * 10) * Math.round(height * 10) * quantity
  if (!Number.isSafeInteger(area)) return null
  const rate = tables.reduce(
    (sum, t) => sum + t.rate[t.from.findLastIndex((from) => area >= Math.round(from * 1e6))],
    0
  )
  const raw = area * rate
  if (!Number.isSafeInteger(raw)) return null
  const total = Math.round(raw / 1e6)
  return total > 0 ? { total, area: area / 1e6 } : null
}

type AreaPricing = {
  name: string
  tables: (o: AreaOptions) => (RateTable | undefined)[]
  /** Primera y tercera línea del mensaje de pedido. */
  message: (o: AreaOptions) => [string, string]
}

export const AREA_PRICING: Record<AreaKind, AreaPricing> = {
  foam: {
    name: "Cartón pluma impreso",
    tables: (o) => [FOAM_BOARD[o.thickness], UV_PRINT],
    message: (o) => [
      `Hola Roka Creativa, quiero cartón pluma impreso de ${o.thickness} mm.`,
      `Acabado: ${o.finish}. Impresión a todo color a una cara con vinilo aplicado.`,
    ],
  },
  magnet: {
    name: "Imantado impreso",
    tables: () => [MAGNET_SHEET, UV_PRINT],
    message: (o) => [
      "Hola Roka Creativa, quiero imantado impreso de 0,5 mm.",
      `Acabado: ${o.finish}. Impresión a todo color a una cara con vinilo aplicado.`,
    ],
  },
  banner: {
    name: "Lona impresa con ollados",
    tables: () => [BANNER],
    message: () => [
      "Hola Roka Creativa, quiero lona fundida de 510 g/m² con impresión UV digital y ollados incluidos.",
      "Impresión a todo color a una cara. Ollados incluidos.",
    ],
  },
  poster: {
    name: "Póster impreso",
    tables: () => [POSTER],
    message: () => [
      "Hola Roka Creativa, quiero un póster en papel de 150 g/m² con impresión UV digital a todo color.",
      "Impresión a todo color a una cara.",
    ],
  },
}

export type AreaSelection = {
  width: number
  height: number
  quantity: number
  options: AreaOptions
  design: DesignChoice
}

/** Precio y mensaje de una selección (mensaje vacío si las medidas o la cantidad no son válidas). */
export function areaOrder(kind: AreaKind, s: AreaSelection) {
  const config = AREA_PRICING[kind]
  const tables = config.tables(s.options)
  const price = tables.every((t): t is RateTable => !!t)
    ? areaPrice(s.width, s.height, s.quantity, tables)
    : null
  const [first, third] = config.message(s.options)
  const fmt = (n: number) => n.toLocaleString("es-ES")
  const message = price
    ? [
        first,
        `Medidas por pieza: ${fmt(s.width)} × ${fmt(s.height)} cm. Cantidad: ${formatNumber(s.quantity)}.`,
        third,
        `Superficie total: ${price.area.toLocaleString("es-ES", { maximumFractionDigits: 2 })} m².`,
        `Total sin IGIC: ${formatCents(price.total)}.`,
        ...closingLines(s.design),
      ].join("\n")
    : ""
  return { price, message }
}
