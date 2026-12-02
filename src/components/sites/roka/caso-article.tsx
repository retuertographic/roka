import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { imageSize } from "./data/image-sizes"
import type { Caso } from "./data/casos"
import { Reveal } from "./reveal"

export function CasoArticle({ caso }: { caso: Caso }) {
  return (
    <article>
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-3xl font-bold tracking-tight">{caso.cliente}</h2>
          {caso.logo && (
            <Image
              src={caso.logo.src}
              alt={caso.logo.alt}
              width={caso.logo.width}
              height={caso.logo.height}
              className={`${caso.logoSize === "lg" ? "h-20" : "h-12"} w-auto max-w-44 object-contain`}
            />
          )}
        </div>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{caso.descripcion}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {caso.servicios.map((s) => (
            <Badge key={s} variant="outline" className="rounded-full">
              {s}
            </Badge>
          ))}
        </div>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {caso.fotos.map((f, i) => (
          <Reveal key={f.src} delay={0.06 * i}>
            <figure className="group relative overflow-hidden rounded-xl border border-white/10">
              <Image
                src={f.src}
                alt={f.alt}
                {...imageSize(f.src)}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
              />
              {f.caption && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-12 text-sm">
                  {f.caption}
                </figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
    </article>
  )
}
