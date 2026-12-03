import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getModel, modelRoute, models } from "@/components/sites/roka/soportes/data"
import { SupportModelPage } from "@/components/sites/roka/soportes/model-page"

type Props = { params: Promise<{ modelo: string }> }

// /soportes-publicitarios/coleccion/* es una ruta propia: no forma parte de estos modelos.
export const dynamicParams = false

export function generateStaticParams() {
  return models.map((m) => ({ modelo: m.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { modelo } = await params
  const model = getModel(modelo)
  if (!model) return {}
  const { title, description } = model.meta
  const url = modelRoute(modelo)
  return {
    title: { absolute: `${title} | Roka Creativa — Soportes publicitarios` },
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | Roka Creativa`, description, url },
  }
}

export default async function SupportModelRoute({ params }: Props) {
  const { modelo } = await params
  const model = getModel(modelo)
  if (!model) notFound()
  return <SupportModelPage model={model} />
}
