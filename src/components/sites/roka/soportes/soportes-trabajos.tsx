"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { imageSize } from "../data/image-sizes"
import { CATEGORIA_LABEL, type Categoria, type Trabajo } from "../data/trabajos"
import { TrabajoLightbox } from "../trabajo-lightbox"

/** Trabajos reales de Roka Creativa (soportes, displays y lonas) con ampliación en modal. */
export function SoportesTrabajos({ items, categorias }: { items: Trabajo[]; categorias: Categoria[] }) {
  const [open, setOpen] = useState<Trabajo | null>(null)

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((t) => (
          <li key={t.image}>
            <button
              type="button"
              onClick={() => setOpen(t)}
              className="group block w-full overflow-hidden rounded-xl border border-white/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Image
                src={t.image}
                alt={t.alt}
                {...imageSize(t.image)}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="sr-only">Ampliar: {t.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        {categorias.map((c) => (
          <Button key={c} variant="outline" nativeButton={false} render={<Link href={`/trabajos#${c}`} />}>
            Ver {CATEGORIA_LABEL[c].toLowerCase()}
            <ArrowRightIcon className="ml-1 size-4" />
          </Button>
        ))}
      </div>
      <TrabajoLightbox trabajo={open} onClose={() => setOpen(null)} />
    </>
  )
}
