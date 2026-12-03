"use client"

import { useState } from "react"

import { formatCents } from "@/lib/contact"
import { DesignField, OrderSummary, QuantityField, unitsLabel } from "../controls"
import { photocallOrder, type DesignChoice } from "../pricing"
import type { PhotocallProduct } from "../types"

export function PhotocallConfigurator({ product }: { product: PhotocallProduct }) {
  const [quantityText, setQuantityText] = useState("1")
  const [design, setDesign] = useState<DesignChoice>("own")
  const quantity = Number(quantityText)
  const { price, message, valid } = photocallOrder(product, quantity, design)
  const quote = product.unit === null

  return (
    <div className="space-y-6">
      <QuantityField id="photocall-quantity" value={quantityText} onChange={setQuantityText} invalid={!valid} />
      <DesignField value={design} onChange={setDesign} />
      <OrderSummary
        label={quote ? "Presupuesto personalizado" : "Total del pedido · sin IGIC"}
        total={quote ? "A presupuestar" : (price?.total ?? null)}
        detail={
          quote
            ? "Indícanos las unidades y te confirmamos el importe."
            : price && `${unitsLabel(quantity)} × ${formatCents(price.unit)} / ud.`
        }
        message={message}
        subject={`${quote ? "Presupuesto" : "Pedido"}: ${product.name}`}
        disabled={!valid}
        note="Pack completo con impresión y bolsa. Precios sin IGIC. Diseño, impuestos y plazo se confirman en el presupuesto."
      />
    </div>
  )
}
