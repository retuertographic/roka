import type { Metadata } from "next"

import { SITE_URL } from "@/lib/site"
import { CONTACT } from "@/lib/contact"
import { JsonLd } from "@/components/sites/roka/json-ld"
import { Reveal } from "@/components/sites/roka/reveal"
import { Breadcrumbs } from "@/components/sites/roka/tienda/breadcrumbs"
import { Faq } from "@/components/sites/roka/tienda/faq"
import { printProducts } from "@/components/sites/roka/imprenta/data"
import { PrintGrid, PrintHelp } from "@/components/sites/roka/imprenta/print-pages"

const title = "Imprenta en Tenerife Sur | Roka Creativa — Flyers, tarjetas y más en Adeje"
const description =
  "Flyers, dípticos, trípticos, tarjetas de visita, pulseras y abanicos personalizados en Adeje, Tenerife Sur. Elige tu producto y consulta precios por cantidad sin IGIC."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/imprenta" },
  openGraph: { title, description, url: "/imprenta" },
}

const faqs = [
  {
    q: "¿Qué necesitas para preparar mi pedido?",
    a: `Producto, unidades, diseño y fecha. Elige las opciones en cada ficha y envíanos el resumen por WhatsApp o email; también puedes llamarnos al ${CONTACT.phone}.`,
  },
  {
    q: "¿Cuánto tarda el pedido?",
    a: "El plazo depende del producto, la cantidad y la aprobación del diseño. Lo confirmamos contigo antes de producir; si tienes un evento, dinos la fecha desde el principio.",
  },
  {
    q: "¿Puedo aportar mi propio diseño?",
    a: "Sí. Envíanos un PDF vectorial, SVG, AI o el archivo de mayor calidad que tengas y revisamos que sirva para imprimir. Si necesitas diseño o adaptación, lo hacemos en el estudio y se presupuesta aparte.",
  },
  {
    q: "¿Cómo recibo mis impresos?",
    a: "Puedes recogerlos en nuestro taller de Calle Tagara, 16 (Adeje) o acordamos la entrega en Tenerife. Para el resto de Canarias, consúltanos.",
  },
]

const listLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Imprenta de Roka Creativa",
  itemListElement: printProducts.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: `${SITE_URL}/imprenta/${p.slug}`,
  })),
}

export default function ImprentaPage() {
  return (
    <main className="flex-1 pt-16">
      <JsonLd data={listLd} />
      <header className="mx-auto w-full max-w-6xl px-4 pt-10 pb-4">
        <Breadcrumbs items={[{ label: "Imprenta" }]} />
        <div className="hero-in mt-10 grid gap-6 [--hero-t:0.6s] [--hero-y:24px] md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h1 className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
              Imprenta en Tenerife Sur
            </h1>
            <p className="mt-3 font-heading text-5xl leading-[0.95] font-bold tracking-tight md:text-7xl">
              Del papel
              <br />
              <span className="text-muted-foreground">al papelón.</span>
            </p>
          </div>
          <p className="max-w-sm text-lg text-muted-foreground">
            Tu marca tiene mucho que contar. Dale color, dale forma, dale a imprimir.
          </p>
        </div>
      </header>

      <section aria-label="Productos de imprenta" className="mx-auto w-full max-w-6xl px-4 py-12">
        <PrintGrid />
        <p className="mt-6 text-xs text-muted-foreground">
          Pedido mínimo: 250 unidades. Diseño no incluido. Precios sin IGIC. Recogida en nuestro taller de
          Adeje o entrega a convenir. Imágenes de ejemplo.
        </p>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 pb-16">
        <Reveal>
          <PrintHelp />
        </Reveal>
      </div>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-24 md:grid-cols-2">
        <Reveal>
          <p className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
            Roka Creativa · Adeje
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Imprenta para negocios y eventos en Tenerife Sur
          </h2>
          <p className="mt-4 text-muted-foreground">
            Flyers, tarjetas de visita, folletos, pulseras y abanicos con opciones de papel, caras y
            acabados. Los precios de cada ficha te dejan comparar tiradas antes de hacer el pedido, y si
            no tienes diseño, lo preparamos en el estudio.
          </p>
          <p className="mt-4 text-muted-foreground">
            Estamos en Adeje y trabajamos con negocios de todo el sur de Tenerife y del resto de Canarias.
            Dinos tu municipio o isla y la fecha que necesitas para confirmar la entrega.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Faq items={faqs} />
        </Reveal>
      </section>
    </main>
  )
}
