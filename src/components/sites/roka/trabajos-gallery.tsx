"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { CATEGORIAS, CATEGORIA_LABEL, type Trabajo } from "./data/trabajos"
import { Reveal } from "./reveal"
import { TrabajoLightbox } from "./trabajo-lightbox"

/** Portfolio completo agrupado por categoría, con visor navegable (← →). */
export function TrabajosGallery({ trabajos }: { trabajos: Trabajo[] }) {
  const ordered = useMemo(
    () => CATEGORIAS.flatMap((c) => trabajos.filter((t) => t.categoria === c)),
    [trabajos]
  )
  const [index, setIndex] = useState<number | null>(null)
  const n = ordered.length
  const prev = () => setIndex((i) => (i === null ? i : (i + n - 1) % n))
  const next = () => setIndex((i) => (i === null ? i : (i + 1) % n))

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : (i + n - 1) % n))
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % n))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, n])

  return (
    <>
      {CATEGORIAS.map((cat) => {
        const items = trabajos.filter((t) => t.categoria === cat)
        if (items.length === 0) return null
        return (
          <section key={cat} id={cat} className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-10">
            <Reveal>
              <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
                {CATEGORIA_LABEL[cat]}
              </h2>
            </Reveal>
            <div className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
              {items.map((t, i) => (
                <Reveal key={t.image} delay={0.05 * Math.min(i, 5)} className="mb-4 break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setIndex(ordered.indexOf(t))}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 text-left"
                    aria-label={`Ampliar: ${t.title}`}
                  >
                    <Image
                      src={t.image}
                      alt={t.alt}
                      width={1200}
                      height={900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1.5 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10">
                      {t.cliente && (
                        <Badge variant="secondary" className="text-xs">
                          {t.cliente}
                        </Badge>
                      )}
                      <span className="font-heading font-semibold">{t.title}</span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </section>
        )
      })}
      <TrabajoLightbox
        wide
        trabajo={index === null ? null : ordered[index]}
        onClose={() => setIndex(null)}
        onPrev={prev}
        onNext={next}
      />
    </>
  )
}
