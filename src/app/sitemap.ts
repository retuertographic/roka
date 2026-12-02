import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE_URL, priority: 1, changeFrequency: "monthly", lastModified: now },
    { url: `${SITE_URL}/servicios`, priority: 0.9, changeFrequency: "monthly", lastModified: now },
    { url: `${SITE_URL}/trabajos`, priority: 0.9, changeFrequency: "weekly", lastModified: now },
    { url: `${SITE_URL}/casos-de-exito`, priority: 0.8, changeFrequency: "monthly", lastModified: now },
  ]
}
