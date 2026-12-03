"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { servicios, serviciosHome } from "./data/servicios"
import { trabajosDe } from "./data/trabajos"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function Services() {
  return (
    <section id="servicios" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-24 md:py-32">
      <Reveal>
        <SectionHeading eyebrow="Servicios" title="Todo lo que tu marca necesita para sonar fuerte" />
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {serviciosHome.map((card, i) => {
          const s = servicios.find((x) => x.titulo === card.servicio)
          if (!s) return null
          const ejemplos = trabajosDe(s.categorias, 4)
          return (
            <Reveal key={card.title} delay={0.08 * i}>
              <Dialog>
                <DialogTrigger className="h-full w-full cursor-pointer text-left">
                  <Card className="group h-full border-white/10 transition-colors hover:border-white/30">
                    <CardHeader>
                      <s.icon className="mb-3 size-8 text-muted-foreground transition-colors group-hover:text-foreground" />
                      <CardTitle className="font-heading text-xl">{card.title}</CardTitle>
                      <CardDescription className="text-base">{card.description}</CardDescription>
                      <span className="mt-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                        Ver más <ArrowRightIcon className="size-3.5" />
                      </span>
                    </CardHeader>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-h-[90dvh] overflow-y-auto p-6 sm:max-w-2xl">
                  <DialogHeader>
                    <div className="flex items-center gap-3">
                      <s.icon className="size-7 text-muted-foreground" />
                      <DialogTitle className="text-2xl font-bold">{s.titulo}</DialogTitle>
                    </div>
                    <DialogDescription className="text-base">{s.detalle}</DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-wrap gap-2">
                    {s.incluye.map((item) => (
                      <Badge key={item} variant="outline" className="rounded-full">
                        {item}
                      </Badge>
                    ))}
                  </div>
                  {ejemplos.length > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {ejemplos.map((t) => (
                        <figure
                          key={t.image}
                          className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black/30"
                        >
                          <Image
                            src={t.image}
                            alt={t.alt}
                            fill
                            sizes="(max-width: 640px) 50vw, 320px"
                            className="object-contain"
                          />
                          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2 pt-6 text-xs">
                            {t.title}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-3 pt-1">
                    {s.pagina && (
                      <Button nativeButton={false} render={<Link href={s.pagina.href} />}>
                        {s.pagina.label}
                      </Button>
                    )}
                    <Button
                      variant={s.pagina ? "outline" : "default"}
                      nativeButton={false}
                      render={<Link href="/trabajos" />}
                    >
                      Ver trabajos reales
                    </Button>
                    <Button variant="outline" nativeButton={false} render={<Link href="/#contacto" />}>
                      Cuéntanos tu proyecto
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
