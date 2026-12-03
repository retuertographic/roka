"use client"

import { useId, useState } from "react"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

import { formatCents, formatNumber } from "@/lib/contact"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { OrderActions } from "../tienda/order-actions"
import {
  flyerFormats,
  PRINT_MINIMUM,
  printOrder,
  printQuantityOptions,
  type DesignChoice,
  type PrintProduct,
} from "./data"

const fieldLabel = "mb-2 block text-sm font-medium"

function Select({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(
          "h-10 w-full min-w-0 appearance-none rounded-lg border border-input bg-input/30 px-3 pr-9 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&>option]:bg-background [&>option]:text-foreground",
          className
        )}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  )
}

function Choice({
  pressed,
  onClick,
  children,
  hint,
}: {
  pressed: boolean
  onClick: () => void
  children: React.ReactNode
  hint?: string
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "flex min-h-10 w-full items-start justify-between gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        pressed
          ? "border-white bg-white text-black"
          : "border-white/15 bg-white/[0.02] hover:border-white/40"
      )}
    >
      <span>
        <span className="block font-medium">{children}</span>
        {hint && (
          <span className={cn("mt-0.5 block text-xs", pressed ? "text-black/70" : "text-muted-foreground")}>
            {hint}
          </span>
        )}
      </span>
      {pressed && <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0" />}
    </button>
  )
}

/** Configurador de imprenta: formato, caras, acabado, cantidad y diseño → pedido por WhatsApp o email. */
export function PrintConfigurator({ product }: { product: PrintProduct }) {
  const id = useId()
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "")
  const [quantityText, setQuantityText] = useState(String(product.variants[0]?.prices[0]?.quantity ?? PRINT_MINIMUM))
  const [design, setDesign] = useState<DesignChoice>("ready")
  const [customFormat, setCustomFormat] = useState("")

  const quantity = Number(quantityText)
  const { variant, quote, custom, plainBracelets, minimum, message, canOrder } = printOrder(product, {
    quantity,
    variantId,
    design,
    customFormat,
  })

  const selectVariant = (next: string) => {
    const v = product.variants.find((x) => x.id === next)
    if (!v) return
    setVariantId(next)
    if (quantity !== PRINT_MINIMUM && !v.prices.some((p) => p.quantity === quantity)) {
      setQuantityText(String(v.prices[0].quantity))
    }
  }

  const facesId = (faces: 1 | 2) =>
    product.slug === "flyers" ? `${variant?.format}-${faces}` : `${variant?.laminated ? "lam" : "sin"}-${faces}`

  const totalText = custom
    ? "A presupuestar"
    : quote
      ? formatCents(quote.total)
      : canOrder
        ? "A presupuestar"
        : "—"

  return (
    <div className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
      <p className="text-sm text-muted-foreground">
        Pedido mínimo: {formatNumber(PRINT_MINIMUM)} unidades.
      </p>

      {product.slug === "flyers" && (
        <div>
          <label htmlFor={`${id}-format`} className={fieldLabel}>
            Formato
          </label>
          <Select
            id={`${id}-format`}
            value={variant?.format}
            onChange={(e) => selectVariant(`${e.target.value}-${variant?.faces}`)}
          >
            {flyerFormats.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </Select>
        </div>
      )}

      {variant?.faces && (
        <fieldset>
          <legend className={fieldLabel}>¿Por cuántas caras?</legend>
          <div className="grid grid-cols-2 gap-2">
            {([1, 2] as const).map((faces) => (
              <Choice key={faces} pressed={variant.faces === faces} onClick={() => selectVariant(facesId(faces))}>
                {faces} {faces === 1 ? "cara" : "caras"}
              </Choice>
            ))}
          </div>
        </fieldset>
      )}

      {product.slug === "tarjetas-de-visita" && (
        <fieldset>
          <legend className={fieldLabel}>Acabado</legend>
          <div className="grid grid-cols-2 gap-2">
            {[false, true].map((laminated) => (
              <Choice
                key={String(laminated)}
                pressed={variant?.laminated === laminated}
                onClick={() => selectVariant(`${laminated ? "lam" : "sin"}-${variant?.faces}`)}
              >
                {laminated ? "Plastificadas" : "Sin plastificar"}
              </Choice>
            ))}
          </div>
          {variant?.laminated && (
            <p className="mt-2 text-xs text-muted-foreground">Disponibles en 250, 500 o 1.000 unidades.</p>
          )}
        </fieldset>
      )}

      {custom && (
        <div>
          <label htmlFor={`${id}-custom`} className={fieldLabel}>
            Formato o medidas <span className="font-normal text-muted-foreground">(opcional)</span>
          </label>
          <Input
            id={`${id}-custom`}
            className="h-10"
            value={customFormat}
            onChange={(e) => setCustomFormat(e.target.value)}
            placeholder="Cuéntanos cómo lo imaginas"
            maxLength={180}
          />
        </div>
      )}

      <div>
        <label htmlFor={`${id}-quantity`} className={fieldLabel}>
          Cantidad
        </label>
        {variant ? (
          <Select id={`${id}-quantity`} value={quantityText} onChange={(e) => setQuantityText(e.target.value)}>
            {printQuantityOptions(variant).map((o) => (
              <option key={o.quantity} value={o.quantity}>
                {o.label}
              </option>
            ))}
          </Select>
        ) : (
          <Input
            id={`${id}-quantity`}
            className="h-10"
            type="number"
            inputMode="numeric"
            min={minimum}
            step={1}
            value={quantityText}
            onChange={(e) => setQuantityText(e.target.value)}
            aria-invalid={!canOrder || undefined}
            aria-describedby={canOrder ? undefined : `${id}-quantity-error`}
          />
        )}
        {!canOrder && (
          <p id={`${id}-quantity-error`} className="mt-2 text-xs text-destructive">
            Introduce una cantidad entera de al menos {formatNumber(minimum)} unidades.
          </p>
        )}
      </div>

      {!custom && (
        <details className="group rounded-xl border border-white/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
            Ver precios por cantidad
            <ChevronDownIcon aria-hidden className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-4 pb-4">
            <table className="w-full text-sm">
              <caption className="sr-only">Precios sin IGIC</caption>
              <thead>
                <tr className="border-b border-white/10 text-left text-xs text-muted-foreground">
                  <th scope="col" className="py-2 font-medium">Cantidad</th>
                  <th scope="col" className="py-2 text-right font-medium">
                    {variant ? "Precio total" : "Precio / ud."}
                  </th>
                </tr>
              </thead>
              <tbody>
                {variant
                  ? variant.prices.map((p) => (
                      <tr
                        key={p.quantity}
                        className={cn("border-b border-white/5", quantity === p.quantity && "bg-white/[0.06]")}
                      >
                        <th scope="row" className="py-1.5 text-left font-normal">
                          <button
                            type="button"
                            className="rounded px-1 underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                            onClick={() => setQuantityText(String(p.quantity))}
                          >
                            {formatNumber(p.quantity)} uds.
                          </button>
                        </th>
                        <td className="py-1.5 text-right tabular-nums">{formatCents(p.total)}</td>
                      </tr>
                    ))
                  : product.tiers.map((tier, i) => {
                      const next = product.tiers[i + 1]
                      const active = quantity >= tier.min && (!next || quantity < next.min)
                      return (
                        <tr key={tier.min} className={cn("border-b border-white/5", active && "bg-white/[0.06]")}>
                          <th scope="row" className="py-1.5 text-left font-normal">
                            <button
                              type="button"
                              className="rounded px-1 underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                              onClick={() => setQuantityText(String(tier.min))}
                            >
                              {formatNumber(tier.min)}
                              {next ? `–${formatNumber(next.min - 1)}` : " o más"}
                            </button>
                          </th>
                          <td className="py-1.5 text-right tabular-nums">{formatCents(tier.unit)}</td>
                        </tr>
                      )
                    })}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-muted-foreground">
              {variant ? variant.label : "El precio del tramo se aplica a todas las unidades del pedido."} · Sin IGIC.
            </p>
          </div>
        </details>
      )}

      {!plainBracelets && (
        <fieldset>
          <legend className={fieldLabel}>¿Tienes diseño?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            <Choice
              pressed={design === "ready"}
              onClick={() => setDesign("ready")}
              hint="Lo revisamos antes de imprimir."
            >
              Tengo mi diseño listo
            </Choice>
            <Choice
              pressed={design === "help"}
              onClick={() => setDesign("help")}
              hint="Te lo diseñamos; se presupuesta aparte."
            >
              Necesito ayuda con el diseño
            </Choice>
          </div>
        </fieldset>
      )}

      <div
        className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm text-muted-foreground">
            {custom ? "Lo preparamos para ti" : "Total del pedido"}
          </span>
          <strong className="font-heading text-2xl font-bold tabular-nums">{totalText}</strong>
        </div>
        {quote && (
          <p className="mt-1 text-right text-xs text-muted-foreground">
            {formatNumber(quantity)} uds. × {formatCents(quote.unit)} / ud.
            {variant ? ` · ${variant.label}` : ""} · sin IGIC
          </p>
        )}
      </div>

      <OrderActions
        message={message}
        subject={`Pedido de imprenta: ${product.name}`}
        disabled={!canOrder}
        note={`${plainBracelets ? "" : "Diseño no incluido. "}Precios sin IGIC. Recogida en nuestro taller de Adeje o entrega a convenir. Revisamos archivos y plazo contigo antes de producir.`}
      />
    </div>
  )
}
