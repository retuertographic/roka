"use client"

import { useState } from "react"
import Image from "next/image"

import { CATEGORIA_LABEL, type Trabajo } from "../data/trabajos"
import { TrabajoLightbox } from "../trabajo-lightbox"

/** Rejilla de trabajos reales que abre el visor con navegación entre ellos. */
export function TallerGallery({ trabajos }: { trabajos: Trabajo[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const n = trabajos.length

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {trabajos.map((t, i) => (
          <li key={t.image}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full cursor-zoom-in text-left focus-visible:outline-none"
              aria-label={`Ampliar: ${t.title}`}
            >
              <span className="relative block aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-colors group-hover:border-white/25 group-focus-visible:ring-2 group-focus-visible:ring-ring">
                <Image
                  src={t.image}
                  alt={t.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 270px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="mt-2 block text-sm font-medium leading-snug">{t.title}</span>
              <span className="block text-xs text-muted-foreground">
                {t.cliente ?? CATEGORIA_LABEL[t.categoria]}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <TrabajoLightbox
        trabajo={index === null ? null : trabajos[index]}
        onClose={() => setIndex(null)}
        onPrev={() => setIndex((i) => (i === null ? i : (i - 1 + n) % n))}
        onNext={() => setIndex((i) => (i === null ? i : (i + 1) % n))}
      />
    </>
  )
}
