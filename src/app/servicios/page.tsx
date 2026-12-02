import type { Metadata } from "next"
import Link from "next/link"

import { SITE_URL } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { servicios } from "@/components/sites/roka/data/servicios"
import { PageHeader } from "@/components/sites/roka/page-header"
import { JsonLd, breadcrumb } from "@/components/sites/roka/json-ld"
import { Reveal } from "@/components/sites/roka/reveal"
import { ServicioSection } from "@/components/sites/roka/servicio-section"

const serviciosLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Servicios de Roka Creativa",
  itemListElement: servicios.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.titulo,
      description: s.resumen,
      areaServed: "Tenerife",
      provider: { "@id": `${SITE_URL}/#negocio` },
    },
  })),
}

const description =
  "Diseño gráfico y branding, imprenta, cartelería, rotulación, soportes y displays, textil, merchandising, desarrollo web y marketing en Adeje, Tenerife Sur."

export const metadata: Metadata = {
  title: { absolute: "Servicios | Roka Creativa — Diseño, imprenta y rotulación en Tenerife Sur" },
  description,
  alternates: { canonical: "/servicios" },
  openGraph: { title: "Servicios de Roka Creativa", description, url: "/servicios" },
}

export default function ServiciosPage() {
  return (
    <main className="flex-1 pt-16">
      <JsonLd data={breadcrumb("Servicios", "/servicios")} />
      <JsonLd data={serviciosLd} />
      <PageHeader eyebrow="Qué hacemos" title="Servicios">
        Todo lo que tu marca necesita, bajo un mismo techo en Adeje: del diseño a la instalación,
        sin intermediarios. Aquí te contamos qué es cada cosa y para qué sirve.
      </PageHeader>
      <div className="mx-auto w-full max-w-6xl space-y-16 px-4 py-12">
        {servicios.map((s) => (
          <ServicioSection key={s.titulo} servicio={s} />
        ))}
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 pb-24">
        <Reveal>
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold">¿Quieres ver estos servicios en acción?</h2>
              <p className="mt-1 text-muted-foreground">Mira los trabajos reales o cuéntanos el tuyo.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/trabajos" />}>
                Ver trabajos
              </Button>
              <Button size="lg" nativeButton={false} render={<Link href="/#contacto" />}>
                Cuéntanoslo
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  )
}
