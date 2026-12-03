import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type { Servicio } from "./data/servicios"
import { trabajosDe } from "./data/trabajos"
import { Reveal } from "./reveal"

export function ServicioSection({ servicio: s }: { servicio: Servicio }) {
  const ejemplos = trabajosDe(s.categorias, 3)
  return (
    <Reveal>
      <section className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:grid-cols-[auto_1fr] md:gap-8">
        <s.icon className="size-10 text-muted-foreground" />
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">{s.titulo}</h2>
          <p className="mt-1 font-medium">{s.resumen}</p>
          <p className="mt-3 max-w-3xl text-muted-foreground">{s.detalle}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {s.incluye.map((item) => (
              <Badge key={item} variant="outline" className="rounded-full">
                {item}
              </Badge>
            ))}
          </div>
          {ejemplos.length > 0 && (
            <div className="mt-6 grid grid-cols-3 gap-3">
              {ejemplos.map((t) => (
                <Link
                  key={t.image}
                  href={`/trabajos#${t.categoria}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black/30"
                  aria-label={`Ver ${t.title} en trabajos`}
                >
                  <Image
                    src={t.image}
                    alt={t.alt}
                    fill
                    sizes="(max-width: 768px) 33vw, 260px"
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            {s.pagina && (
              <Link
                href={s.pagina.href}
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 hover:underline"
              >
                {s.pagina.label} <ArrowRightIcon className="size-3.5" />
              </Link>
            )}
            <Link
              href={`/trabajos#${s.categorias[0]}`}
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Ver estos trabajos en el portfolio <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  )
}
