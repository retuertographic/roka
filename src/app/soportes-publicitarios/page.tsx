import type { Metadata } from "next"
import Link from "next/link"

import { formatCents } from "@/lib/contact"
import { SITE_URL } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { trabajosDe, type Categoria } from "@/components/sites/roka/data/trabajos"
import { JsonLd } from "@/components/sites/roka/json-ld"
import { Reveal } from "@/components/sites/roka/reveal"
import { SectionHeading } from "@/components/sites/roka/section-heading"
import { Breadcrumbs } from "@/components/sites/roka/tienda/breadcrumbs"
import { LANDING, SOPORTES_ROUTE, collectionHref, collections, getModel, models } from "@/components/sites/roka/soportes/data"
import { cardPrice, fromPrice } from "@/components/sites/roka/soportes/pricing"
import { SoportesTrabajos } from "@/components/sites/roka/soportes/soportes-trabajos"
import { SupportCard } from "@/components/sites/roka/soportes/support-card"
import type { SupportCollection } from "@/components/sites/roka/soportes/types"

const TRABAJOS_CATEGORIAS: Categoria[] = ["soportes-displays", "lonas-vallas"]

const { title, description } = LANDING.meta

export const metadata: Metadata = {
  title: { absolute: `${title} | Roka Creativa — Banderas, roll-ups y lonas` },
  description,
  alternates: { canonical: SOPORTES_ROUTE },
  openGraph: { title: `${title} | Roka Creativa`, description, url: SOPORTES_ROUTE },
}

/** Precio «desde» de una colección: el mínimo de sus modelos. */
function collectionPrice(c: SupportCollection) {
  if (c.model) {
    const model = getModel(c.model)
    return model ? cardPrice(model) : undefined
  }
  const prices = models
    .filter((m) => m.collection === c.slug)
    .map(fromPrice)
    .filter((p): p is number => p !== null)
  if (!prices.length) return undefined
  return {
    strong: `Desde ${formatCents(Math.min(...prices))}`,
    small: c.slug === "banderas" ? "Conjunto S · 1 ud. · sin IGIC" : "1 unidad · sin IGIC",
  }
}

const listLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  url: `${SITE_URL}${SOPORTES_ROUTE}`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: collections.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `${SITE_URL}${collectionHref(c)}`,
    })),
  },
}

export default function SoportesPage() {
  return (
    <main className="flex-1 pt-16">
      <JsonLd data={listLd} />
      <div className="mx-auto w-full max-w-6xl px-4 pt-8">
        <Breadcrumbs items={[{ label: "Soportes publicitarios" }]} />
      </div>
      <header className="mx-auto w-full max-w-6xl px-4 pt-10 pb-4">
        <div className="hero-in [--hero-t:0.6s] [--hero-y:24px]">
          <h1 className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
            Soportes publicitarios en Tenerife
          </h1>
          <p className="mt-3 font-heading text-5xl font-bold tracking-tight md:text-6xl">
            {LANDING.title}
            <br />
            <span className="text-muted-foreground">{LANDING.em}</span>
          </p>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{LANDING.intro}</p>
        </div>
      </header>

      <section id="colecciones" aria-labelledby="colecciones-title" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 id="colecciones-title" className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Elige tu colección
          </h2>
          <p className="text-sm text-muted-foreground">{collections.length} colecciones</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((c, i) => (
            <SupportCard
              key={c.slug}
              href={collectionHref(c)}
              image={c.image}
              alt={c.alt}
              name={c.name}
              detail={c.detail}
              description={c.description}
              price={collectionPrice(c)}
              action={c.model ? "Calcular precio" : "Ver colección"}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
              priority={i < 2}
            />
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">{LANDING.note}</p>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <Reveal>
          <SectionHeading eyebrow="Trabajos reales" title="Soportes que ya están en la calle." />
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Roll-ups, displays y lonas que hemos diseñado, impreso y montado para marcas de Tenerife.
          </p>
          <div className="mt-8">
            <SoportesTrabajos items={trabajosDe(TRABAJOS_CATEGORIAS, 8)} categorias={TRABAJOS_CATEGORIAS} />
          </div>
        </Reveal>
      </section>

      <section id="ayuda-soportes" className="mx-auto w-full max-w-6xl px-4 pt-6 pb-24">
        <Reveal>
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold">{LANDING.help.title}</h2>
              <p className="mt-1 text-muted-foreground">{LANDING.help.text}</p>
            </div>
            <Button size="lg" nativeButton={false} render={<Link href={LANDING.help.href} />}>
              {LANDING.help.action}
            </Button>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
