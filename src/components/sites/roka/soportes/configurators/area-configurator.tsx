"use client"

import { useState, type ReactNode } from "react"

import { Input } from "@/components/ui/input"
import { formatNumber } from "@/lib/contact"
import { cn } from "@/lib/utils"
import { BannerArt, FoamArt, MagnetArt, PosterArt } from "../area-art"
import { AREA_PRICING, areaOrder, validMeasure, type AreaOptions } from "../area-pricing"
import { ChoiceGroup, DesignField, OrderSummary, QuantityField, choiceClass, legendClass } from "../controls"
import type { DesignChoice } from "../pricing"
import type { AreaKind } from "../types"

type KindConfig = {
  defaults: [string, string]
  presets: [number, number][]
  art: (w: number, h: number, o: AreaOptions) => ReactNode
  previewLine: (o: AreaOptions) => string
  previewNote: string
  /** Lo que incluye (lona y póster no tienen opciones). */
  note?: string
  priceLine: string
  pieceSuffix: (o: AreaOptions) => string
  conditions: string
}

const CONDITIONS =
  "Precio calculado según la superficie total de las piezas. Sin IGIC. El diseño o la adaptación de archivos, si los necesitas, se presupuestan aparte. Confirmamos las medidas de fabricación y el plazo antes de producir."

const KINDS: Record<AreaKind, KindConfig> = {
  foam: {
    defaults: ["50", "70"],
    presets: [
      [30, 40],
      [50, 70],
      [70, 100],
      [100, 100],
    ],
    art: (w, h, o) => <FoamArt width={w} height={h} thickness={o.thickness} gloss={o.finish === "Brillo"} />,
    previewLine: (o) => `${o.thickness} mm · ${o.finish} · Una cara`,
    previewNote: "Vista orientativa. Imprimimos tu diseño.",
    priceLine: "Cartón pluma + impresión a todo color + vinilo aplicado",
    pieceSuffix: (o) => `${o.thickness} mm · ${o.finish}`,
    conditions: `Impresión a una cara. ${CONDITIONS}`,
  },
  magnet: {
    defaults: ["50", "30"],
    presets: [
      [30, 20],
      [50, 30],
      [60, 40],
      [100, 50],
    ],
    art: (w, h, o) => <MagnetArt width={w} height={h} gloss={o.finish === "Brillo"} />,
    previewLine: (o) => `0,5 mm · ${o.finish} · Una cara`,
    previewNote: "Vista orientativa. Imprimimos tu diseño.",
    priceLine: "Lámina imantada + impresión a todo color + vinilo aplicado",
    pieceSuffix: (o) => `0,5 mm · ${o.finish}`,
    conditions: `Impresión a una cara. ${CONDITIONS}`,
  },
  banner: {
    defaults: ["200", "100"],
    presets: [
      [100, 100],
      [200, 100],
      [300, 100],
      [300, 200],
    ],
    art: (w, h) => <BannerArt width={w} height={h} />,
    previewLine: () => "510 g/m² · Ollados incluidos",
    previewNote: "Vista orientativa. La distribución de ollados se confirma con el pedido.",
    note: "Lona fundida de 510 g/m² con impresión UV digital a todo color a una cara. Impresión y ollados incluidos.",
    priceLine: "Lona 510 g/m² + impresión a todo color + ollados",
    pieceSuffix: () => "Ollados incluidos",
    conditions: `Ollados incluidos. Confirmamos su distribución al preparar el pedido. Impresión a una cara. ${CONDITIONS}`,
  },
  poster: {
    defaults: ["50", "70"],
    presets: [
      [29.7, 42],
      [42, 59.4],
      [50, 70],
      [70, 100],
    ],
    art: (w, h) => <PosterArt width={w} height={h} />,
    previewLine: () => "Papel 150 g/m² · A todo color",
    previewNote: "Vista orientativa. Imprimimos tu diseño.",
    note: "Papel póster de 150 g/m² con impresión UV digital a todo color a una cara. Impresión a color incluida.",
    priceLine: "Papel 150 g/m² + impresión UV a todo color",
    pieceSuffix: () => "Impresión incluida",
    conditions: `Papel impreso a una cara. Marco no incluido. ${CONDITIONS}`,
  },
}

const parse = (value: string) => (value.trim() ? Number(value.replace(",", ".")) : NaN)
const fmt = (n: number) => n.toLocaleString("es-ES")

function FinishChoice({ finish, onChange }: { finish: string; onChange: (f: string) => void }) {
  return (
    <ChoiceGroup
      legend="Acabado de impresión"
      value={finish}
      onChange={onChange}
      options={["Mate", "Brillo"].map((f) => ({ value: f, label: f }))}
    />
  )
}

export function AreaConfigurator({ kind }: { kind: AreaKind }) {
  const config = KINDS[kind]
  const [widthText, setWidthText] = useState(config.defaults[0])
  const [heightText, setHeightText] = useState(config.defaults[1])
  const [quantityText, setQuantityText] = useState("1")
  const [options, setOptionsState] = useState<AreaOptions>({ thickness: 5, finish: "Mate" })
  const [design, setDesign] = useState<DesignChoice>("own")
  const setOptions = (patch: Partial<AreaOptions>) => setOptionsState((o) => ({ ...o, ...patch }))

  const width = parse(widthText)
  const height = parse(heightText)
  const quantity = Number(quantityText)
  const { price, message } = areaOrder(kind, { width, height, quantity, options, design })
  const [defaultW, defaultH] = config.defaults.map(Number)
  const id = `area-${kind}`
  const measureInvalid = (v: number) => !validMeasure(v)

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center lg:sticky lg:top-24">
        <p className="font-heading text-xs tracking-widest text-muted-foreground uppercase">Tu formato, a medida</p>
        <div className="mt-4">{config.art(price ? width : defaultW, price ? height : defaultH, options)}</div>
        <p className="mt-2 font-heading text-xl font-bold">
          {price ? `${fmt(width)} × ${fmt(height)} cm` : "Introduce tus medidas"}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{config.previewLine(options)}</p>
        <p className="mt-2 text-xs text-muted-foreground">{config.previewNote}</p>
      </div>

      <div className="space-y-6">
        {kind === "foam" ? (
          <>
            <ChoiceGroup
              legend="Grosor del cartón pluma"
              value={options.thickness}
              onChange={(thickness) => setOptions({ thickness })}
              options={[5, 10].map((t) => ({ value: t, label: `${t} mm` }))}
            />
            <FinishChoice finish={options.finish} onChange={(finish) => setOptions({ finish })} />
          </>
        ) : kind === "magnet" ? (
          <>
            <p className="text-sm text-muted-foreground">Lámina imantada de 0,5 mm con vinilo impreso aplicado.</p>
            <FinishChoice finish={options.finish} onChange={(finish) => setOptions({ finish })} />
          </>
        ) : (
          <p className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-muted-foreground">
            {config.note}
          </p>
        )}

        <fieldset>
          <legend className={legendClass}>Tus medidas (cm)</legend>
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <label htmlFor={`${id}-width`} className="mb-1.5 block text-xs text-muted-foreground">
                Ancho
              </label>
              <Input
                id={`${id}-width`}
                inputMode="decimal"
                value={widthText}
                onChange={(e) => setWidthText(e.target.value)}
                aria-invalid={measureInvalid(width) || undefined}
                aria-describedby={`${id}-dim-help`}
                className="h-10"
              />
            </div>
            <span aria-hidden className="pb-2 text-muted-foreground">
              ×
            </span>
            <div className="flex-1">
              <label htmlFor={`${id}-height`} className="mb-1.5 block text-xs text-muted-foreground">
                Alto
              </label>
              <Input
                id={`${id}-height`}
                inputMode="decimal"
                value={heightText}
                onChange={(e) => setHeightText(e.target.value)}
                aria-invalid={measureInvalid(height) || undefined}
                aria-describedby={`${id}-dim-help`}
                className="h-10"
              />
            </div>
          </div>
          <p id={`${id}-dim-help`} className="mt-2 text-xs text-muted-foreground">
            En centímetros, desde 1 cm. Puedes usar un decimal (por ejemplo, 29,7).
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Medidas habituales">
            {config.presets.map(([w, h]) => (
              <button
                key={`${w}x${h}`}
                type="button"
                aria-pressed={width === w && height === h}
                onClick={() => {
                  setWidthText(fmt(w))
                  setHeightText(fmt(h))
                }}
                className={cn(choiceClass, "min-h-8 px-3 py-1 text-xs")}
              >
                {fmt(w)} × {fmt(h)}
              </button>
            ))}
          </div>
        </fieldset>

        <QuantityField
          id={`${id}-quantity`}
          label="Cantidad de piezas iguales"
          value={quantityText}
          onChange={setQuantityText}
          invalid={!Number.isSafeInteger(quantity) || quantity < 1}
        />

        {!price && (
          <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm" role="alert">
            Revisa las medidas y la cantidad: medidas desde 1 cm con un decimal como máximo y una cantidad entera de al
            menos 1. Para medidas fuera de rango, consúltanos.
          </p>
        )}

        <DesignField value={design} onChange={setDesign} />

        <OrderSummary
          label="Tu precio completo · sin IGIC"
          total={price?.total ?? null}
          detail={
            price ? (
              <>
                {config.priceLine}
                <br />
                {formatNumber(quantity)} {quantity === 1 ? "pieza" : "piezas"} de {fmt(width)} × {fmt(height)} cm ·{" "}
                {config.pieceSuffix(options)}
              </>
            ) : (
              config.priceLine
            )
          }
          message={message}
          subject={`Pedido: ${AREA_PRICING[kind].name}`}
          disabled={!price}
          note={config.conditions}
        />
      </div>
    </div>
  )
}
