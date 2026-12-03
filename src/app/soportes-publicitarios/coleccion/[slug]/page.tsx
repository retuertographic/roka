import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Breadcrumbs } from "@/components/sites/roka/tienda/breadcrumbs"
import {
  SOPORTES_ROUTE,
  collectionPages,
  collectionRoute,
  getModel,
  modelRoute,
} from "@/components/sites/roka/soportes/data"
import { cardPrice } from "@/components/sites/roka/soportes/pricing"
import { SupportCard } from "@/components/sites/roka/soportes/support-card"
import type { SupportModel } from "@/components/sites/roka/soportes/types"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return collectionPages.map((c) => ({ slug: c.slug }))
}

const findCollection = (slug: string) => collectionPages.find((c) => c.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const c = findCollection(slug)
  if (!c) return {}
  const { title, description } = c.page.meta
  const url = collectionRoute(slug)
  return {
    title: { absolute: `${title} | Roka Creativa — Soportes publicitarios` },
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | Roka Creativa`, description, url },
  }
}

const GRID: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
}

export default async function SupportCollectionPage({ params }: Props) {
  const { slug } = await params
  const c = findCollection(slug)
  if (!c) notFound()
  const list = c.page.models.map(getModel).filter((m): m is SupportModel => !!m)

  return (
    <main className="flex-1 pt-16">
      <div className="mx-auto w-full max-w-6xl px-4 pt-8">
        <Breadcrumbs items={[{ label: "Soportes publicitarios", href: SOPORTES_ROUTE }, { label: c.name }]} />
      </div>
      <header className="mx-auto w-full max-w-6xl px-4 pt-10 pb-4">
        <div className="hero-in [--hero-t:0.6s] [--hero-y:24px]">
          <Link
            href={`${SOPORTES_ROUTE}#colecciones`}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            <ArrowLeftIcon aria-hidden className="size-4" /> Todas las colecciones
          </Link>
          <h1 className="mt-4 font-heading text-5xl font-bold tracking-tight md:text-6xl">
            {c.page.title}
            <span className="text-muted-foreground">{c.page.em}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{c.page.intro}</p>
        </div>
      </header>
      <section aria-labelledby="modelos-title" className="mx-auto w-full max-w-6xl px-4 pt-8 pb-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 id="modelos-title" className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Elige tu modelo
          </h2>
          <p className="text-sm text-muted-foreground">
            {list.length} {list.length === 1 ? "producto" : "productos"}
          </p>
        </div>
        <div className={cn("grid gap-4", GRID[list.length] ?? GRID[4])}>
          {list.map((m, i) => (
            <SupportCard
              key={m.slug}
              href={modelRoute(m.slug)}
              image={m.card.image}
              alt={m.card.alt}
              category={c.name}
              name={m.name}
              detail={m.card.detail}
              description={m.card.description}
              price={cardPrice(m)}
              action="Ver producto"
              sizes={
                list.length === 2
                  ? "(max-width: 640px) 100vw, 560px"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
              }
              priority={i < 2}
            />
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Imágenes orientativas. Personalizamos cada producto con tu diseño. Las opciones disponibles y el precio
          completo se muestran en su ficha.
        </p>
      </section>
    </main>
  )
}
