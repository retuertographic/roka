"use client"

import { useState } from "react"

import { formatCents } from "@/lib/contact"
import { DesignField, OrderSummary, QuantityField, unitsLabel } from "../controls"
import { tentOrder, type DesignChoice } from "../pricing"
import type { TentProduct } from "../types"

export function TentConfigurator({ product }: { product: TentProduct }) {
  const [quantityText, setQuantityText] = useState("1")
  const [design, setDesign] = useState<DesignChoice>("own")
  const quantity = Number(quantityText)
  const { price, message } = tentOrder(product, quantity, design)

  return (
    <div className="space-y-6">
      <QuantityField id="tent-quantity" value={quantityText} onChange={setQuantityText} invalid={!price} />
      <DesignField value={design} onChange={setDesign} />
      <OrderSummary
        total={price?.total ?? null}
        detail={price && `${unitsLabel(quantity)} × ${formatCents(price.unit)} / ud.`}
        message={message}
        subject={`Pedido: ${product.name}`}
        disabled={!price}
        note="Pack con estructura, techo impreso y bolsa con ruedas. Precios sin IGIC. Cerramientos y contrapesos aparte. Diseño, impuestos y plazo se confirman en el presupuesto."
      />
    </div>
  )
}
