import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getPrintProduct, printProducts } from "@/components/sites/roka/imprenta/data"
import { PrintProductPage } from "@/components/sites/roka/imprenta/print-pages"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return printProducts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getPrintProduct((await params).slug)
  if (!product) return {}
  const url = `/imprenta/${product.slug}`
  const title = `${product.metaTitle} | Roka Creativa — Imprenta en Adeje`
  const description = `${product.description} Consulta opciones y precios sin IGIC. Recogida en Adeje, Tenerife Sur.`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: product.image, width: 1200, height: 1200 }] },
  }
}

export default async function Page({ params }: Props) {
  const product = getPrintProduct((await params).slug)
  if (!product) notFound()
  return <PrintProductPage product={product} />
}
