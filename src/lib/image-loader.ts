"use client"

import { IMAGE_SIZES } from "@/components/sites/roka/data/image-sizes"

// Solo en el build estático (GitHub Pages): usa las variantes WebP que genera
// scripts/build-static-images.mjs, con la misma regla de anchos.
const WIDTHS = [384, 640, 828, 1080, 1200, 1600, 1920]
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ""

export default function staticImageLoader({ src, width }: { src: string; width: number }) {
  const original = IMAGE_SIZES[src]?.[0] ?? 1920
  const available = [...WIDTHS.filter((w) => w < original), Math.min(original, 1920)]
  const w = available.find((a) => a >= width) ?? available[available.length - 1]
  return `${BASE_PATH}/_img${src.replace(/\.\w+$/, "")}-${w}.webp`
}
