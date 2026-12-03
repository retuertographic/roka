"use client"

import { useState } from "react"

import { formatCents } from "@/lib/contact"
import { ChoiceGroup, DesignField, OrderSummary, QuantityField, TierTable, tierLabel, unitsLabel } from "../controls"
import { FLAG_BASES, flagOrder, flagTiers, type DesignChoice, type FlagPack } from "../pricing"
import type { FlagProduct } from "../types"

export function FlagConfigurator({ product }: { product: FlagProduct }) {
  const [sizeId, setSizeId] = useState(product.sizes[0].id)
  const [pack, setPack] = useState<FlagPack>("complete")
  const [baseId, setBaseId] = useState<string>(FLAG_BASES[0].id)
  const [quantityText, setQuantityText] = useState("1")
  const [design, setDesign] = useState<DesignChoice>("own")
  const quantity = Number(quantityText)
  const { size, price, complete, base, message } = flagOrder(product, { sizeId, pack, baseId, quantity, design })
  const tiers = flagTiers(product, sizeId)

  return (
    <div className="space-y-6">
      <ChoiceGroup
        legend="Tamaño"
        value={sizeId}
        onChange={setSizeId}
        options={product.sizes.map((s) => ({ value: s.id, label: s.id }))}
      />
      <dl className="grid grid-cols-2 gap-3 text-sm" aria-live="polite">
        <div className="rounded-xl border border-white/10 p-3">
          <dt className="text-xs text-muted-foreground">Tela</dt>
          <dd className="mt-0.5 font-medium">
            {size.width} × {size.height} cm
          </dd>
        </div>
        <div className="rounded-xl border border-white/10 p-3">
          <dt className="text-xs text-muted-foreground">Altura con soporte</dt>
          <dd className="mt-0.5 font-medium">≈ {(size.mounted / 100).toLocaleString("es-ES")} m</dd>
        </div>
      </dl>
      <ChoiceGroup
        legend="¿Qué necesitas?"
        value={pack}
        onChange={setPack}
        options={[
          { value: "complete", label: "Conjunto completo" },
          { value: "fabric", label: "Solo tela" },
        ]}
        hint={
          complete
            ? "Bandera + soporte + una base + bolsa de transporte."
            : "Solo la tela impresa. No incluye soporte, base ni bolsa de transporte."
        }
      />
      {complete && (
        <ChoiceGroup
          legend="Base incluida"
          value={baseId}
          onChange={setBaseId}
          options={FLAG_BASES.map((b) => ({ value: b.id, label: b.name }))}
          hint={base.description}
        />
      )}
      <QuantityField id="flag-quantity" value={quantityText} onChange={setQuantityText} invalid={!price} />
      {tiers.length > 1 && (
        <TierTable
          summary="Ver precios por cantidad"
          note={`Cuantas más unidades, mejor precio. PVP por unidad sin IGIC · talla ${sizeId}.`}
          head={["Cantidad", "Precio / ud."]}
          rows={tiers.map((t, i) => {
            const next = tiers[i + 1]?.min
            return {
              key: String(t.min),
              label: tierLabel(t.min, next),
              cells: [formatCents(complete ? t.complete : t.fabric)],
              selected: quantity >= t.min && (!next || quantity < next),
              onPick: () => setQuantityText(String(t.min)),
            }
          })}
        />
      )}
      <TierTable
        summary="Comparar tamaños y precios · 1 unidad"
        head={["Tamaño", "Completo / ud.", "Tela / ud."]}
        rows={product.sizes.map((s) => ({
          key: s.id,
          label: s.id,
          cells: [formatCents(s.complete), formatCents(s.fabric)],
          selected: s.id === sizeId,
          onPick: () => setSizeId(s.id),
        }))}
      />
      <DesignField value={design} onChange={setDesign} />
      <OrderSummary
        total={price?.total ?? null}
        detail={
          price &&
          `${unitsLabel(quantity)} × ${formatCents(price.unit)} / ud. · ${complete ? "Conjunto completo" : "Solo tela"} · ${sizeId}`
        }
        message={message}
        subject={`Pedido: ${product.name} ${sizeId}`}
        disabled={!price}
        note="Precios sin IGIC. Impuestos y diseño se confirman en el presupuesto. Revisamos tu archivo y el plazo antes de producir."
      />
    </div>
  )
}
