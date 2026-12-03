import type { Metadata } from "next"

import { trabajos } from "@/components/sites/roka/data/trabajos"
import { JsonLd, breadcrumb } from "@/components/sites/roka/json-ld"
import { PageHeader } from "@/components/sites/roka/page-header"
import { TrabajosGallery } from "@/components/sites/roka/trabajos-gallery"

const description =
  "Portfolio real de Roka Creativa: rotulación de vehículos y helicópteros, lonas, señalética, murales, imprenta y branding para clientes de Tenerife. Filtra por categoría."

export const metadata: Metadata = {
  title: { absolute: "Trabajos | Roka Creativa — Rotulación, imprenta y diseño en Tenerife Sur" },
  description,
  alternates: { canonical: "/trabajos" },
  openGraph: { title: "Trabajos de Roka Creativa", description, url: "/trabajos" },
}

export default function TrabajosPage() {
  return (
    <main className="flex-1 pt-16">
      <JsonLd data={breadcrumb("Trabajos", "/trabajos")} />
      <PageHeader eyebrow="Portfolio" title="Trabajos">
        Del helicóptero al flyer: una muestra real de lo que sale de nuestro taller para marcas de
        todo Tenerife. Filtra por categoría y amplía cada foto para ver los detalles.
      </PageHeader>
      <TrabajosGallery trabajos={trabajos} />
    </main>
  )
}
