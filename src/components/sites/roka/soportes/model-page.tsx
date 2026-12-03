import Image from "next/image"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { SITE_URL } from "@/lib/site"
import { cn } from "@/lib/utils"
import { JsonLd } from "../json-ld"
import { Breadcrumbs, type Crumb } from "../tienda/breadcrumbs"
import { AreaConfigurator } from "./configurators/area-configurator"
import { FlagConfigurator } from "./configurators/flag-configurator"
import { PhotocallConfigurator } from "./configurators/photocall-configurator"
import { RollupConfigurator } from "./configurators/rollup-configurator"
import { TentConfigurator } from "./configurators/tent-configurator"
import { SOPORTES_ROUTE, collectionHref, getCollection, modelRoute, siblingsOf } from "./data"
import type { AreaKind, SupportModel } from "./types"

const EYEBROW = "Soportes publicitarios · Tenerife y Canarias"
const eyebrowClass = "font-heading text-sm tracking-widest text-muted-foreground uppercase"

const AREA_PAGES: Record<AreaKind, { eyebrow: string; title: string; intro: string; label: string }> = {
  foam: {
    eyebrow: "Cartón pluma · Impresión a todo color",
    title: "Cartón pluma impreso a medida",
    intro: "5 o 10 mm · Mate o brillo · Impresión a color incluida.",
    label: "Calcula tu cartón pluma",
  },
  magnet: {
    eyebrow: "Imantados · 0,5 mm · A todo color",
    title: "Imantado impreso a medida",
    intro:
      "Lámina de 0,5 mm con vinilo impreso. Mate o brillo. Para superficies metálicas compatibles; consulta su uso en tu vehículo.",
    label: "Calcula tu imantado",
  },
  banner: {
    eyebrow: "Lonas · 510 g/m² · Ollados incluidos",
    title: "Lona impresa con ollados",
    intro: "Lona de 510 g/m² · Impresión a color y ollados incluidos.",
    label: "Calcula tu lona",
  },
  poster: {
    eyebrow: "Pósteres · Papel 150 g/m² · Impresión incluida",
    title: "Póster impreso a medida",
    intro: "Papel de 150 g/m² · Impresión UV a todo color incluida.",
    label: "Calcula tu póster",
  },
}

function sizeLabel(m: SupportModel) {
  switch (m.kind) {
    case "rollup":
      return `${m.product.width} × ${m.product.height} cm`
    case "photocall":
      return `${m.product.size} · ${m.product.modules}`
    case "tent":
      return m.product.size
    default:
      return m.name
  }
}

function SizeLinks({ label, model }: { label: string; model: SupportModel }) {
  return (
    <nav aria-label={label}>
      <p className="mb-2 text-sm font-medium">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {siblingsOf(model).map((m) => {
          const current = m.slug === model.slug
          return (
            <li key={m.slug}>
              <Link
                href={modelRoute(m.slug)}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  current
                    ? "border-white bg-white text-black"
                    : "border-white/15 bg-white/[0.02] hover:border-white/40"
                )}
              >
                {sizeLabel(m)}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function Specs({ items, title = "Ficha técnica y qué incluye" }: { items: string[]; title?: string }) {
  return (
    <details className="group rounded-xl border border-white/10 bg-white/[0.02]">
      <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="mr-2 inline-block transition-transform group-open:rotate-90">
          ›
        </span>
        {title}
      </summary>
      <ul className="list-disc space-y-1 px-4 pb-4 pl-9 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </details>
  )
}

function ProductLayout({
  model,
  backLabel,
  note,
  eyebrow = EYEBROW,
  title,
  intro,
  children,
}: {
  model: SupportModel
  backLabel: string
  note: string
  eyebrow?: string
  title: string
  intro: React.ReactNode
  children: React.ReactNode
}) {
  const collection = getCollection(model.collection)
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
      <div className="lg:sticky lg:top-24">
        <Link
          href={collection ? collectionHref(collection) : SOPORTES_ROUTE}
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          <ArrowLeftIcon aria-hidden className="size-4" /> {backLabel}
        </Link>
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <Image
            src={model.card.image}
            alt={model.card.alt}
            width={1200}
            height={1200}
            sizes="(max-width: 1024px) 100vw, 576px"
            priority
            className="aspect-square w-full object-cover"
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{note}</p>
      </div>
      <div className="space-y-6">
        <div>
          <p className={eyebrowClass}>{eyebrow}</p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
          <div className="mt-3 text-muted-foreground">{intro}</div>
        </div>
        {children}
      </div>
    </div>
  )
}

function ModelBody({ model }: { model: SupportModel }) {
  switch (model.kind) {
    case "flag":
      return (
        <ProductLayout
          model={model}
          backLabel="Ver todas las banderas"
          note="Imagen orientativa. Imprimimos tu diseño en la bandera; consulta las medidas de cada tamaño."
          title={model.product.name}
          intro={
            <>
              <p className="font-heading text-xl text-foreground">{model.product.line}</p>
              <p className="mt-2">
                Elige tamaño y conjunto. Si ya tienes soporte, puedes pedir únicamente la tela.
              </p>
            </>
          }
        >
          <FlagConfigurator product={model.product} />
        </ProductLayout>
      )
    case "rollup": {
      const p = model.product
      return (
        <ProductLayout
          model={model}
          backLabel="Ver todos los roll-ups"
          note="Imagen orientativa. Personalizamos la gráfica con tu diseño."
          title={p.name}
          intro={<p>Impresión a color y bolsa de transporte incluidas.</p>}
        >
          <SizeLinks label="Elige tamaño" model={model} />
          <RollupConfigurator product={p} />
          <Specs
            items={[
              `Medidas: ${p.width} × ${p.height} cm.`,
              "Estructura de aluminio con mecanismo enrollable.",
              "Tejido Oxford de 200 g/m² e impresión por sublimación a todo color.",
              "Bolsa de transporte incluida.",
            ]}
          />
        </ProductLayout>
      )
    }
    case "photocall": {
      const p = model.product
      return (
        <ProductLayout
          model={model}
          backLabel="Ver todos los photocalls"
          note="Imagen orientativa. Personalizamos la gráfica con tu diseño."
          eyebrow="Photocalls · Pack completo"
          title={`${p.name} · ${p.size}`}
          intro={<p>Estructura plegable, gráfica impresa y bolsa incluidas.</p>}
        >
          <SizeLinks label="Elige formato" model={model} />
          <PhotocallConfigurator product={p} />
          <Specs
            items={[
              `Gráfica: ${p.width} × ${p.height} cm.`,
              `Estructura plegable de ${p.modules} módulos.`,
              "Poliéster textil de 210 g/m² impreso.",
              "Bolsa de transporte de nylon incluida.",
            ]}
          />
        </ProductLayout>
      )
    }
    case "tent": {
      const p = model.product
      return (
        <ProductLayout
          model={model}
          backLabel="Ver todas las carpas"
          note="Imagen orientativa. Personalizamos el techo con tu diseño."
          eyebrow="Carpas personalizadas · Pack completo"
          title={p.name}
          intro={<p>Estructura, techo impreso y bolsa con ruedas incluidos.</p>}
        >
          <SizeLinks label="Elige medida" model={model} />
          <TentConfigurator product={p} />
          <Specs
            items={[
              `Medida de la carpa: ${p.size}.`,
              "Aluminio con perfil hexagonal de 40 mm.",
              "Estructura plegable y techo personalizado incluido.",
              "Poliéster impermeable de 260 g/m².",
              "Bolsa de transporte de nylon con ruedas.",
            ]}
          />
          <Specs
            title="Accesorios opcionales"
            items={[
              "Pared completa, media pared, pared con ventana o estor, techo de recambio y contrapesos.",
              "Consulta compatibilidad y presupuesto por separado.",
            ]}
          />
        </ProductLayout>
      )
    }
    case "area": {
      const page = AREA_PAGES[model.area]
      return (
        <>
          <header className="max-w-3xl">
            <p className={eyebrowClass}>{page.eyebrow}</p>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight md:text-5xl">{page.title}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{page.intro}</p>
          </header>
          <section aria-label={page.label} className="mt-10">
            <AreaConfigurator kind={model.area} />
          </section>
        </>
      )
    }
  }
}

/** Ficha de un soporte publicitario con su configurador. */
export function SupportModelPage({ model }: { model: SupportModel }) {
  const collection = getCollection(model.collection)
  const crumbs: Crumb[] = [{ label: "Soportes publicitarios", href: SOPORTES_ROUTE }]
  if (collection?.page) crumbs.push({ label: collection.name, href: collectionHref(collection) })
  crumbs.push({ label: model.kind === "area" && collection ? collection.name : model.name })

  return (
    <main className="flex-1 pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: model.name,
          description: model.meta.description,
          url: `${SITE_URL}${modelRoute(model.slug)}`,
          image: `${SITE_URL}${model.card.image}`,
          areaServed: [
            { "@type": "Place", name: "Tenerife" },
            { "@type": "Place", name: "Islas Canarias" },
          ],
          provider: { "@id": `${SITE_URL}/#negocio` },
        }}
      />
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-24">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8">
          <ModelBody model={model} />
        </div>
      </div>
    </main>
  )
}
