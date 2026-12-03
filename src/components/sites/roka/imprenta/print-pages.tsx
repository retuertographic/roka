import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon, CheckIcon, PlusIcon } from "lucide-react"

import { SITE_URL } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { JsonLd } from "../json-ld"
import { Reveal } from "../reveal"
import { Breadcrumbs } from "../tienda/breadcrumbs"
import { printProducts, type PrintProduct } from "./data"
import { PrintConfigurator } from "./print-configurator"

/** Rejilla de productos del listado /imprenta. */
export function PrintGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {printProducts.map((p, i) => {
        const href = `/imprenta/${p.slug}`
        return (
          <li key={p.slug}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/25">
              <Link href={href} tabIndex={-1} aria-hidden className="block overflow-hidden bg-black">
                <Image
                  src={p.image}
                  alt={`${p.name}: ejemplo de acabado`}
                  width={1200}
                  height={1200}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  priority={i < 3}
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-heading text-xl font-bold tracking-tight">
                  <Link href={href} className="outline-none focus-visible:underline">
                    {p.name}
                  </Link>
                </h2>
                <p className="mt-1 text-muted-foreground">{p.punchline}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <strong className="text-sm">{p.priceLabel}</strong>
                  <Button size="sm" variant="outline" nativeButton={false} render={<Link href={href} />}>
                    Ver opciones
                  </Button>
                </div>
              </div>
            </article>
          </li>
        )
      })}
    </ul>
  )
}

/** Llamada a la acción para encargos que no están en el catálogo. */
export function PrintHelp() {
  return (
    <div className="flex flex-col items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4">
        <PlusIcon aria-hidden className="size-10 shrink-0 text-muted-foreground" />
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
            ¿Tienes otra idea entre papeles?
          </h2>
          <p className="mt-1 text-muted-foreground">
            Cuéntanos qué necesitas para tu negocio o evento en Tenerife y Canarias.
          </p>
        </div>
      </div>
      <Button size="lg" nativeButton={false} render={<Link href="/#contacto" />}>
        Lo vemos juntos <ArrowUpRightIcon className="ml-1 size-4" />
      </Button>
    </div>
  )
}

function productLd(p: PrintProduct) {
  const url = `${SITE_URL}/imprenta/${p.slug}`
  const offerPrices = p.variants.length
    ? p.variants.flatMap((v) => v.prices.map((x) => x.total))
    : p.tiers.map((t) => t.unit * t.min)
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: `${SITE_URL}${p.image}`,
    url,
    brand: { "@type": "Brand", name: "Roka Creativa" },
    ...(offerPrices.length
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: (Math.min(...offerPrices) / 100).toFixed(2),
            highPrice: (Math.max(...offerPrices) / 100).toFixed(2),
            seller: { "@id": `${SITE_URL}/#negocio` },
          },
        }
      : {}),
  }
}

/** Ficha de producto de imprenta con configurador. */
export function PrintProductPage({ product }: { product: PrintProduct }) {
  return (
    <main className="flex-1 pt-16">
      <JsonLd data={productLd(product)} />
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-16">
        <Breadcrumbs items={[{ label: "Imprenta", href: "/imprenta" }, { label: product.name }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black">
              <Image
                src={product.image}
                alt={`${product.name}: ejemplo de acabado`}
                width={1200}
                height={1200}
                sizes="(min-width: 1152px) 540px, (min-width: 1024px) 46vw, 100vw"
                priority
                className="aspect-square w-full object-cover"
              />
              <figcaption className="border-t border-white/10 px-4 py-2 text-xs text-muted-foreground">
                Ejemplo de acabado · Tu diseño irá aquí
              </figcaption>
            </figure>
          </div>
          <div className="min-w-0">
            <p className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
              Imprenta · Tenerife Sur
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight md:text-5xl">{product.name}</h1>
            <p className="mt-3 font-heading text-xl">{product.punchline}</p>
            <p className="mt-3 text-muted-foreground">{product.description}</p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {product.specs.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm">
                  <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PrintConfigurator product={product} />
            </div>
          </div>
        </div>
      </div>
      <PrintRelated current={product.slug} />
    </main>
  )
}

function PrintRelated({ current }: { current: string }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-24">
      <Reveal>
        <p className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
          Sigue dándole color
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">Más ideas en papel.</h2>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {printProducts
            .filter((p) => p.slug !== current)
            .map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/imprenta/${p.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 font-medium transition-colors outline-none hover:border-white/30 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {p.name}
                  <ArrowUpRightIcon aria-hidden className="size-4 text-muted-foreground" />
                </Link>
              </li>
            ))}
        </ul>
      </Reveal>
    </section>
  )
}
