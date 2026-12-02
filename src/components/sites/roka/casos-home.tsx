import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { imageSize } from "./data/image-sizes"
import { casos } from "./data/casos"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

/** Casos destacados en la home: cliente, foto principal y logo (alto del logo en px Tailwind). */
const DESTACADOS = [
  { cliente: "Helidream Helicopters", foto: "/clientes/helidream/lona-gran-formato.jpg", logo: "h-16" },
  { cliente: "H10 Hotels", foto: "/clientes/h10/senaletica-piscina-mar.jpg", logo: "h-10" },
  { cliente: "Naviera Armas", foto: "/trabajos/mural-nespresso-coffee-break.jpg", logo: "h-10" },
  { cliente: "Abama Resort", foto: "/trabajos/senaletica-resort-abama.jpg", logo: "h-16" },
]

export function CasosHome() {
  const destacados = DESTACADOS.map((d) => ({ ...d, caso: casos.find((c) => c.cliente === d.cliente)! }))
  const otros = casos.filter((c) => !DESTACADOS.some((d) => d.cliente === c.cliente))

  return (
    <section id="clientes" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-24 md:py-32">
      <Reveal>
        <SectionHeading eyebrow="Casos de éxito" title="Marcas que ya suenan fuerte" titleClassName="max-w-3xl" />
      </Reveal>
      <div className="mt-16 space-y-20">
        {destacados.map(({ caso, foto, logo }, i) => {
          const img = caso.fotos.find((f) => f.src === foto) ?? caso.fotos[0]
          return (
            <Reveal key={caso.cliente}>
              <article className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
                <Link
                  href="/casos-de-exito"
                  className={cn(
                    "group block overflow-hidden rounded-2xl border border-white/10",
                    i % 2 === 1 && "md:order-2"
                  )}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    {...imageSize(img.src)}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div>
                  {caso.logo && (
                    <Image
                      src={caso.logo.src}
                      alt=""
                      width={200}
                      height={64}
                      className={cn(logo, "w-auto max-w-44 object-contain opacity-90")}
                    />
                  )}
                  <h3 className="mt-4 font-heading text-3xl font-bold tracking-tight">{caso.cliente}</h3>
                  <p className="mt-3 text-lg text-muted-foreground">{caso.descripcion}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {caso.servicios.slice(0, 4).map((s) => (
                      <Badge key={s} variant="outline" className="rounded-full">
                        {s}
                      </Badge>
                    ))}
                  </div>
                  <Link
                    href="/casos-de-exito"
                    className="mt-6 inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
                  >
                    Ver el caso completo <ArrowRightIcon className="size-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
      <Reveal className="mt-16 flex flex-col items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:justify-between">
        <p className="text-muted-foreground">
          También: <span className="text-foreground">{otros.map((c) => c.cliente).join(" · ")}</span>
        </p>
        <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/casos-de-exito" />}>
          Ver todos los casos <ArrowRightIcon className="ml-1 size-4" />
        </Button>
      </Reveal>
    </section>
  )
}
