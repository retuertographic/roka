/**
 * Precio y resumen de pedido de roll-ups, photocalls, carpas y banderas (mismas tarifas
 * y lógica que el catálogo de origen, sin gastos de envío). Importes en céntimos, sin IGIC.
 */
import { formatCents, formatNumber } from "@/lib/contact"
import type {
  FlagProduct,
  FlagTier,
  PhotocallProduct,
  RollupProduct,
  SupportModel,
  TentProduct,
} from "./types"

export type DesignChoice = "own" | "help"

export const DESIGN_LABEL: Record<DesignChoice, string> = {
  own: "Tengo mi diseño",
  help: "Necesito ayuda con el diseño",
}

export const PICKUP_LINE = "Recogida en vuestro taller de Adeje o entrega a convenir."

const units = (n: number) => `${formatNumber(n)} ${n === 1 ? "ud." : "uds."}`

/** Cierre común de todos los mensajes de pedido. */
export function closingLines(design: DesignChoice) {
  return [
    `Diseño: ${DESIGN_LABEL[design]}${design === "own" ? " (os envío el archivo)." : "."}`,
    PICKUP_LINE,
    "Quiero confirmar diseño, impuestos y plazo.",
  ]
}

const priceLine = (price: { unit: number; total: number } | null, quantity: number) =>
  price
    ? `Precio sin IGIC: ${formatCents(price.unit)} / ud. · ${units(quantity)} · Total sin IGIC: ${formatCents(price.total)}.`
    : ""

const validQuantity = (q: number) => Number.isSafeInteger(q) && q >= 1

// --- Roll-up ----------------------------------------------------------------------------------

/** Tramos de cantidad: 1, 2, 3–4, 5–9 y 10+ (5 % de descuento por tramo). */
export const ROLLUP_TIERS = [1, 2, 3, 5, 10]

export function rollupPrice(product: RollupProduct, quantity: number) {
  if (!validQuantity(quantity)) return null
  const tier = ROLLUP_TIERS.findLastIndex((min) => quantity >= min)
  const unit = product.prices[tier]
  const total = unit * quantity
  return Number.isSafeInteger(total) ? { unit, total } : null
}

export function rollupOrder(product: RollupProduct, quantity: number, design: DesignChoice) {
  const price = rollupPrice(product, quantity)
  const message = [
    `Hola Roka Creativa, quiero ${product.name}.`,
    `Cantidad: ${formatNumber(quantity)}.`,
    "Aluminio enrollable, tejido Oxford 200 g/m² sublimado a todo color y bolsa de transporte.",
    priceLine(price, quantity),
    ...closingLines(design),
  ]
    .filter(Boolean)
    .join("\n")
  return { price, message }
}

// --- Photocall --------------------------------------------------------------------------------

export function photocallPrice(product: PhotocallProduct, quantity: number) {
  if (product.unit === null || !validQuantity(quantity)) return null
  const total = product.unit * quantity
  return Number.isSafeInteger(total) ? { unit: product.unit, total } : null
}

export function photocallOrder(product: PhotocallProduct, quantity: number, design: DesignChoice) {
  const price = photocallPrice(product, quantity)
  const valid = validQuantity(quantity) && (product.unit === null || !!price)
  const message = [
    `Hola Roka Creativa, quiero presupuesto para ${product.name} (${product.size}), ${product.width} × ${product.height} cm.`,
    `Cantidad: ${formatNumber(quantity)}.`,
    "Pack completo: estructura de aluminio plegable, impresión en poliéster textil de 210 g/m² y bolsa de nylon.",
    price ? priceLine(price, quantity) : "Precio pendiente de presupuesto.",
    ...closingLines(design),
  ].join("\n")
  return { price, message, valid }
}

// --- Carpa ------------------------------------------------------------------------------------

export function tentPrice(product: TentProduct, quantity: number) {
  if (!validQuantity(quantity)) return null
  const total = product.unit * quantity
  return Number.isSafeInteger(total) ? { unit: product.unit, total } : null
}

export function tentOrder(product: TentProduct, quantity: number, design: DesignChoice) {
  const price = tentPrice(product, quantity)
  const message = [
    `Hola Roka Creativa, quiero presupuesto para ${product.name}.`,
    `Cantidad: ${formatNumber(quantity)}.`,
    "Pack completo: estructura de aluminio plegable de perfil hexagonal de 40 mm, techo impreso en poliéster impermeable de 260 g/m² y bolsa de nylon con ruedas.",
    priceLine(price, quantity),
    ...closingLines(design),
  ]
    .filter(Boolean)
    .join("\n")
  return { price, message }
}

// --- Bandera ----------------------------------------------------------------------------------

export const FLAG_BASES = [
  { id: "cruz", name: "Cruz", description: "Incluye flotador para llenar de agua y hacer de peso." },
  { id: "piqueta", name: "Piqueta", description: "Para clavar en un terreno compatible." },
  { id: "pared", name: "Pared", description: "Soporte de fijación a pared." },
  { id: "coche", name: "Coche", description: "Base para colocar bajo una rueda." },
] as const

export type FlagPack = "complete" | "fabric"

export function flagTiers(product: FlagProduct, sizeId: string): FlagTier[] {
  const size = product.sizes.find((s) => s.id === sizeId)
  return size ? (size.tiers ?? [{ min: 1, complete: size.complete, fabric: size.fabric }]) : []
}

export function flagPrice(product: FlagProduct, sizeId: string, pack: FlagPack, quantity: number) {
  if (!product.sizes.some((s) => s.id === sizeId) || !validQuantity(quantity)) return null
  const tier = flagTiers(product, sizeId)
    .filter((t) => t.min <= quantity)
    .at(-1)
  if (!tier) return null
  const unit = pack === "complete" ? tier.complete : tier.fabric
  return Number.isSafeInteger(unit * quantity) ? { unit, total: unit * quantity } : null
}

export type FlagSelection = {
  sizeId: string
  pack: FlagPack
  baseId: string
  quantity: number
  design: DesignChoice
}

export function flagOrder(product: FlagProduct, s: FlagSelection) {
  const size = product.sizes.find((x) => x.id === s.sizeId) ?? product.sizes[0]
  const price = flagPrice(product, s.sizeId, s.pack, s.quantity)
  const complete = s.pack === "complete"
  const base = FLAG_BASES.find((b) => b.id === s.baseId) ?? FLAG_BASES[0]
  const message = [
    `Hola Roka Creativa, quiero ${product.name}, tamaño ${s.sizeId}.`,
    `Cantidad: ${formatNumber(s.quantity)}.`,
    `Tela: ${size.width} × ${size.height} cm.`,
    complete
      ? `Conjunto completo, base ${base.name} y bolsa de transporte. Altura con soporte aproximada: ${size.mounted} cm.`
      : "Solo tela, sin soporte, base ni bolsa de transporte.",
    priceLine(price, s.quantity),
    ...closingLines(s.design),
  ]
    .filter(Boolean)
    .join("\n")
  return { size, price, complete, base, message }
}

// --- Tarjetas ---------------------------------------------------------------------------------

/** Precio «desde» de un modelo (1 unidad), o null si se presupuesta / calcula a medida. */
export function fromPrice(model: SupportModel): number | null {
  switch (model.kind) {
    case "flag":
      return Math.min(...model.product.sizes.map((s) => s.complete))
    case "rollup":
      return model.product.prices[0]
    case "photocall":
      return model.product.unit
    case "tent":
      return model.product.unit
    default:
      return null
  }
}

export function cardPrice(model: SupportModel) {
  const from = fromPrice(model)
  if (from !== null) {
    return {
      strong: `Desde ${formatCents(from)}`,
      small: model.kind === "flag" ? "Conjunto S · 1 ud. · sin IGIC" : "1 unidad · sin IGIC",
    }
  }
  if (model.kind === "area") return { strong: "Calcula tu precio", small: "Según medidas y cantidad · sin IGIC" }
  return { strong: "A presupuestar", small: "Presupuesto según tu pedido" }
}
