import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/site"
import { printProducts } from "@/components/sites/roka/imprenta/data"
import {
  collectionPages,
  collectionRoute,
  modelRoute,
  models,
  SOPORTES_ROUTE,
} from "@/components/sites/roka/soportes/data"

export const dynamic = "force-static"

type Entry = MetadataRoute.Sitemap[number]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
    url: `${SITE_URL}${path}`,
    priority,
    changeFrequency,
    lastModified: now,
  })
  return [
    page("", 1),
    page("/servicios", 0.9),
    page("/trabajos", 0.9, "weekly"),
    page("/casos-de-exito", 0.8),
    page("/rotulacion", 0.9),
    page("/diseno-grafico", 0.9),
    page("/imprenta", 0.9),
    ...printProducts.map((p) => page(`/imprenta/${p.slug}`, 0.7)),
    page(SOPORTES_ROUTE, 0.9),
    ...collectionPages.map((c) => page(collectionRoute(c.slug), 0.7)),
    ...models.map((m) => page(modelRoute(m.slug), 0.6)),
    page("/vinilo-por-metros", 0.8),
  ]
}
