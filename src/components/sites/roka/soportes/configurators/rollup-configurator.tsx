"use client"

import { useState } from "react"

import { formatCents } from "@/lib/contact"
import { DesignField, OrderSummary, QuantityField, TierTable, tierLabel, unitsLabel } from "../controls"
import { ROLLUP_TIERS, rollupOrder, type DesignChoice } from "../pricing"
import type { RollupProduct } from "../types"

export function RollupConfigurator({ product }: { product: RollupProduct }) {
  const [quantityText, setQuantityText] = useState("1")
  const [design, setDesign] = useState<DesignChoice>("own")
  const quantity = Number(quantityText)
  const { price, message } = rollupOrder(product, quantity, design)

  return (
    <div className="space-y-6">
      <QuantityField id="rollup-quantity" value={quantityText} onChange={setQuantityText} invalid={!price} />
      <TierTable
        summary="Ver descuentos por cantidad"
        note="PVP por unidad sin IGIC. Mismo tamaño y configuración."
        head={["Cantidad", "Precio / ud.", "Descuento"]}
        rows={ROLLUP_TIERS.map((min, i) => {
          const next = ROLLUP_TIERS[i + 1]
          return {
            key: String(min),
            label: tierLabel(min, next),
            cells: [formatCents(product.prices[i]), `${i * 5} %`],
            selected: quantity >= min && (!next || quantity < next),
            onPick: () => setQuantityText(String(min)),
          }
        })}
      />
      <DesignField value={design} onChange={setDesign} />
      <OrderSummary
        total={price?.total ?? null}
        detail={price && `${unitsLabel(quantity)} × ${formatCents(price.unit)} / ud.`}
        message={message}
        subject={`Pedido: ${product.name}`}
        disabled={!price}
        note="Precios sin IGIC. Impuestos, diseño y plazo se confirman en el presupuesto. Revisamos tu archivo antes de producir."
      />
    </div>
  )
}
