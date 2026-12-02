"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { imageSize } from "./data/image-sizes"
import { CATEGORIA_LABEL, destacados, type Trabajo } from "./data/trabajos"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"
import { TrabajoLightbox } from "./trabajo-lightbox"

export function Portfolio() {
  const [selected, setSelected] = useState<Trabajo | null>(null)

  return (
    <section
      id="trabajos"
      className="w-full scroll-mt-20 border-y border-white/10 bg-white/[0.02] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <SectionHeading eyebrow="Trabajos" title="Proyectos que dejan huella" />
        </Reveal>
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {destacados.map((t, i) => (
            <Reveal key={t.image} delay={0.06 * i} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setSelected(t)}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 text-left transition-all hover:border-white/30"
                aria-label={`Ver detalle: ${t.title}`}
              >
                <Image
                  src={t.image}
                  alt={t.alt}
                  {...imageSize(t.image)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex flex-col items-start bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
                  <Badge variant="secondary" className="mb-2 w-fit">
                    {CATEGORIA_LABEL[t.categoria]}
                  </Badge>
                  <span className="font-heading text-xl font-semibold">{t.title}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/trabajos" />}>
            Ver todos los trabajos <ArrowRightIcon className="ml-1 size-4" />
          </Button>
        </Reveal>
      </div>
      <TrabajoLightbox trabajo={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
