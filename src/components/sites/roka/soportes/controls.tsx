"use client"

import type { ReactNode } from "react"

import { Input } from "@/components/ui/input"
import { formatCents, formatNumber } from "@/lib/contact"
import { cn } from "@/lib/utils"
import { OrderActions } from "../tienda/order-actions"
import { DESIGN_LABEL, type DesignChoice } from "./pricing"

/** Piezas de formulario compartidas por los configuradores de soportes. */

export const choiceClass =
  "min-h-10 rounded-lg border border-white/15 bg-white/[0.02] px-3.5 py-2 text-sm font-medium transition-colors outline-none hover:border-white/40 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"

export const legendClass = "mb-2 text-sm font-medium"

export function ChoiceGroup<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  hint,
}: {
  legend: string
  options: { value: T; label: ReactNode }[]
  value: T
  onChange: (value: T) => void
  hint?: ReactNode
}) {
  return (
    <fieldset>
      <legend className={legendClass}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={choiceClass}
          >
            {o.label}
          </button>
        ))}
      </div>
      {hint && <p className="mt-2 text-xs text-muted-foreground">{hint}</p>}
    </fieldset>
  )
}

export function QuantityField({
  id,
  value,
  onChange,
  invalid,
  label = "Cantidad",
}: {
  id: string
  value: string
  onChange: (value: string) => void
  invalid: boolean
  label?: string
}) {
  return (
    <div>
      <label htmlFor={id} className={cn(legendClass, "block")}>
        {label}
      </label>
      <Input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        step={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className="h-10 max-w-40"
      />
      {invalid && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-destructive">
          Introduce una cantidad entera de al menos 1 unidad.
        </p>
      )}
    </div>
  )
}

export type TierRow = { key: string; label: string; cells: string[]; selected: boolean; onPick: () => void }

/** Tabla de precios por tramos dentro de un <details>. */
export function TierTable({
  summary,
  note,
  head,
  rows,
}: {
  summary: string
  note?: string
  head: string[]
  rows: TierRow[]
}) {
  return (
    <details className="group rounded-xl border border-white/10 bg-white/[0.02]">
      <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="mr-2 inline-block transition-transform group-open:rotate-90">
          ›
        </span>
        {summary}
      </summary>
      <div className="px-4 pb-4">
        {note && <p className="mb-3 text-xs text-muted-foreground">{note}</p>}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs text-muted-foreground">
                {head.map((h) => (
                  <th key={h} scope="col" className="py-2 pr-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r.key}
                  aria-current={r.selected || undefined}
                  className={cn("border-b border-white/5", r.selected && "bg-white/[0.06]")}
                >
                  <th scope="row" className="py-1 pr-3 text-left font-normal">
                    <button
                      type="button"
                      onClick={r.onPick}
                      className="rounded px-1 py-1 underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {r.label}
                    </button>
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={i} className="py-1 pr-3 tabular-nums">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  )
}

/** Etiqueta del tramo de cantidad: "1", "3–4", "10+". */
export const tierLabel = (min: number, next: number | undefined) =>
  `${next ? (next === min + 1 ? min : `${min}–${next - 1}`) : `${min}+`} uds.`

export function DesignField({ value, onChange }: { value: DesignChoice; onChange: (v: DesignChoice) => void }) {
  return (
    <ChoiceGroup
      legend="Tu diseño"
      value={value}
      onChange={onChange}
      options={[
        { value: "own", label: DESIGN_LABEL.own },
        { value: "help", label: "Necesito ayuda" },
      ]}
      hint={
        value === "own"
          ? "Nos envías tu archivo por WhatsApp o email y lo revisamos antes de producir."
          : "Lo diseñamos o adaptamos por ti en el estudio. Se presupuesta aparte."
      }
    />
  )
}

export const unitsLabel = (n: number) => `${formatNumber(n)} ${n === 1 ? "unidad" : "unidades"}`

/** Total en vivo + botones de pedido por WhatsApp / email. */
export function OrderSummary({
  label = "Total del pedido · sin IGIC",
  total,
  detail,
  message,
  subject,
  disabled,
  note,
}: {
  label?: string
  /** Céntimos, o texto (p. ej. "A presupuestar"); null muestra un guion. */
  total: number | string | null
  detail?: ReactNode
  message: string
  subject: string
  disabled: boolean
  note?: string
}) {
  return (
    <div id="pedido" className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div aria-live="polite" aria-atomic="true">
        <p className="text-xs tracking-widest text-muted-foreground uppercase">{label}</p>
        <p className="mt-1 font-heading text-4xl font-bold tracking-tight tabular-nums">
          {total === null ? "—" : typeof total === "number" ? formatCents(total) : total}
        </p>
        {detail && <p className="mt-1 text-sm text-muted-foreground">{detail}</p>}
      </div>
      <OrderActions message={message} subject={subject} disabled={disabled} note={note} />
      <p className="text-xs text-muted-foreground">
        Recogida en nuestro taller de Adeje o entrega a convenir.
      </p>
    </div>
  )
}
