import type { Metadata } from "next"

import { CasoArticle } from "@/components/sites/roka/caso-article"
import { casos } from "@/components/sites/roka/data/casos"
import { JsonLd, breadcrumb } from "@/components/sites/roka/json-ld"
import { SectionHeading } from "@/components/sites/roka/section-heading"

const description =
  "Proyectos integrales de imagen de marca en Tenerife: Helidream Helicopters, Galería de Arte Goma, Naviera Armas, Abama Resort, H10 Hotels, Barceló Teguise, Royal Hideaway, Super Llave, Jocar, León Tours y Blue Oasis."

export const metadata: Metadata = {
  title: { absolute: "Casos de éxito | Roka Creativa — Proyectos integrales en Tenerife Sur" },
  description,
  alternates: { canonical: "/casos-de-exito" },
  openGraph: { title: "Casos de éxito de Roka Creativa", description, url: "/casos-de-exito" },
}

export default function CasosPage() {
  return (
    <main className="flex-1 pt-16">
      <JsonLd data={breadcrumb("Casos de éxito", "/casos-de-exito")} />
      <section id="clientes" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-24 md:py-32">
        <SectionHeading
          as="h1"
          eyebrow="Casos de éxito"
          title="Marcas que ya suenan fuerte"
          titleClassName="max-w-3xl"
          className="hero-in [--hero-t:0.6s] [--hero-y:24px]"
        />
        <div className="mt-16 space-y-24">
          {casos.map((c) => (
            <CasoArticle key={c.cliente} caso={c} />
          ))}
        </div>
      </section>
    </main>
  )
}
