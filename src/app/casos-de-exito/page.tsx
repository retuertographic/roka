import type { Metadata } from "next"

import { CasoArticle } from "@/components/sites/roka/caso-article"
import { casos } from "@/components/sites/roka/data/casos"
import { Reveal } from "@/components/sites/roka/reveal"
import { SectionHeading } from "@/components/sites/roka/section-heading"

const description =
  "Proyectos integrales de imagen de marca en Tenerife: Helidream Helicopters, Galería de Arte Goma, Naviera Armas, Abama Resort, H10 Hotels, Barceló, Royal Hideaway y más."

export const metadata: Metadata = {
  title: { absolute: "Casos de éxito | Roka Creativa — Proyectos integrales en Tenerife Sur" },
  description,
  alternates: { canonical: "/casos-de-exito" },
  openGraph: { title: "Casos de éxito de Roka Creativa", description, url: "/casos-de-exito" },
}

export default function CasosPage() {
  return (
    <main className="flex-1 pt-16">
      <section id="clientes" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-24 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Casos de éxito"
            title="Marcas que ya suenan fuerte"
            titleClassName="max-w-3xl"
          />
        </Reveal>
        <div className="mt-16 space-y-24">
          {casos.map((c) => (
            <CasoArticle key={c.cliente} caso={c} />
          ))}
        </div>
      </section>
    </main>
  )
}
