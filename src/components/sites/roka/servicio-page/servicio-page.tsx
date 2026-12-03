import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, MailIcon, MessageCircleIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { mailtoUrl, whatsappUrl } from "@/lib/contact"
import { SITE_URL } from "@/lib/site"
import { trabajosDe } from "../data/trabajos"
import { JsonLd } from "../json-ld"
import { Reveal } from "../reveal"
import { SectionHeading } from "../section-heading"
import { Breadcrumbs } from "../tienda/breadcrumbs"
import { Faq } from "../tienda/faq"
import type { ServicioPageData } from "./content"
import { TallerGallery } from "./taller-gallery"

const pad2 = (n: number) => String(n).padStart(2, "0")

const eyebrow = "font-heading text-sm tracking-widest text-muted-foreground uppercase"

export function servicioMetadata(page: ServicioPageData): Metadata {
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: page.path },
    openGraph: { title: page.ogTitle, description: page.metaDescription, url: page.path },
  }
}

function serviceLd(page: ServicioPageData) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${page.path}#servicio`,
    name: page.serviceName,
    serviceType: page.serviceType,
    description: page.metaDescription,
    url: `${SITE_URL}${page.path}`,
    image: `${SITE_URL}${page.image.src}`,
    areaServed: { "@type": "Place", name: "Tenerife" },
    provider: { "@id": `${SITE_URL}/#negocio` },
  }
}

/** Plantilla oscura de las páginas de servicio (/rotulacion, /diseno-grafico). */
export function ServicioPage({ page }: { page: ServicioPageData }) {
  const trabajos = trabajosDe(page.trabajos.categorias, page.trabajos.limit)
  const whatsapp = whatsappUrl(page.cta.whatsapp)

  return (
    <main className="flex-1 pt-16">
      <JsonLd data={serviceLd(page)} />

      {/* Cabecera */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-8 pb-10 md:pt-10">
        <Breadcrumbs items={[{ label: "Servicios", href: "/servicios" }, { label: page.crumb }]} />
        <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-12">
          <div className="hero-in [--hero-t:0.6s] [--hero-y:24px]">
            <h1>
              <span className={`block ${eyebrow}`}>{page.h1}</span>
              <span className="mt-4 block font-heading text-5xl leading-[1.02] font-bold tracking-tight md:text-6xl lg:text-7xl">
                {page.punchline[0]}
                <span className="block text-muted-foreground">{page.punchline[1]}</span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" nativeButton={false} render={<Link href="/#contacto" />}>
                Pedir presupuesto <PlusIcon className="ml-1 size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<a href={whatsapp} target="_blank" rel="noopener noreferrer" />}
              >
                <MessageCircleIcon className="mr-1 size-4" /> WhatsApp
              </Button>
            </div>
          </div>
          <figure className="hero-in [--hero-t:0.8s] [--hero-y:32px]">
            <Image
              src={page.image.src}
              alt={page.image.alt}
              width={1600}
              height={1200}
              preload
              sizes="(max-width: 768px) calc(100vw - 32px), 540px"
              className="aspect-[4/3] h-auto w-full rounded-2xl border border-white/10 bg-white/[0.02] object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Qué incluye */}
      <section aria-label="Qué incluye" className="mx-auto w-full max-w-6xl px-4 pb-16">
        <ul className="flex flex-wrap gap-2 border-t border-white/10 pt-8">
          {page.incluye.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-sm"
            >
              <CheckIcon className="size-3.5 text-muted-foreground" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Hecho a la medida */}
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <div className="md:sticky md:top-24 md:self-start">
          <p className={eyebrow}>{page.storyEyebrow}</p>
          <h2 className="mt-3 font-heading text-4xl font-bold tracking-tight md:text-5xl">
            Hecho a la medida de tu proyecto.
          </h2>
          <Link
            href="/#contacto"
            className="mt-6 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4 hover:text-muted-foreground"
          >
            Cuéntanos tu idea <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>
        <div className="border-t border-white/10">
          {page.story.map((row, i) => (
            <details key={row.title} className="group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-center gap-4 rounded-md py-5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                <span className="font-heading text-xs tracking-widest text-muted-foreground tabular-nums">
                  {pad2(i + 1)}
                </span>
                <h3 className="flex-1 font-heading text-lg font-semibold tracking-tight md:text-xl">{row.title}</h3>
                <PlusIcon
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="pb-6 pl-8 leading-relaxed text-muted-foreground md:pl-9">{row.text}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Qué enviarnos, medidas… */}
      {page.bloques && page.bloques.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-4 py-12">
          <div className={`grid gap-4 ${page.bloques.length > 1 ? "md:grid-cols-2" : ""}`}>
            {page.bloques.map((b) => (
              <Reveal key={b.title}>
                <article className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                  <p className={eyebrow}>{b.eyebrow}</p>
                  <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight md:text-3xl">{b.title}</h2>
                  {b.intro && <p className="mt-3 text-muted-foreground">{b.intro}</p>}
                  <ul className="mt-5 space-y-3">
                    {b.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Comparativa */}
      {page.comparativa && (
        <section className="mx-auto w-full max-w-6xl px-4 py-12">
          <Reveal>
            <SectionHeading eyebrow={page.comparativa.eyebrow} title={page.comparativa.title} />
            {page.comparativa.intro && (
              <p className="mt-4 max-w-2xl text-muted-foreground">{page.comparativa.intro}</p>
            )}
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {page.comparativa.rows.map(([name, encaja, cuidado]) => (
                <article key={name} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <h3 className="font-heading text-xl font-bold">{name}</h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="text-xs tracking-widest text-muted-foreground uppercase">
                        {page.comparativa?.headers[1]}
                      </dt>
                      <dd className="mt-1">{encaja}</dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-widest text-muted-foreground uppercase">
                        {page.comparativa?.headers[2]}
                      </dt>
                      <dd className="mt-1 text-muted-foreground">{cuidado}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* Trabajos reales */}
      {trabajos.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-4 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionHeading eyebrow="Trabajos reales" title={page.trabajos.title} />
              <p className="mt-4 max-w-2xl text-muted-foreground">{page.trabajos.intro}</p>
            </div>
            <Link
              href={`/trabajos#${page.trabajos.categorias[0]}`}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium underline underline-offset-4 hover:text-muted-foreground"
            >
              Ver más trabajos <ArrowUpRightIcon className="size-3.5" />
            </Link>
          </div>
          <div className="mt-8">
            <TallerGallery trabajos={trabajos} />
          </div>
        </section>
      )}

      {/* Proceso */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <SectionHeading eyebrow="Cómo trabajamos" title="Del primer mensaje al resultado." />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {page.proceso.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <span className="font-heading text-3xl font-bold text-muted-foreground tabular-nums">
                    {pad2(i + 1)}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Preguntas frecuentes */}
      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <SectionHeading eyebrow="Lo que nos preguntan" title="Todo un poco más claro." />
        <Faq items={page.faqs} />
      </section>

      {/* Relacionados */}
      <section aria-labelledby="relacionados" className="mx-auto w-full max-w-6xl px-4 py-12">
        <p id="relacionados" className={eyebrow}>
          Tu idea puede seguir creciendo
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {page.related.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <span>
                  <span className="block font-heading font-semibold">{link.label}</span>
                  {link.text && <span className="mt-1 block text-sm text-muted-foreground">{link.text}</span>}
                </span>
                <PlusIcon
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:rotate-90"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Llamada final */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-8 pb-24">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-xl">
              <p className={eyebrow}>Pide tu presupuesto</p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight md:text-4xl">{page.cta.title}</h2>
              <p className="mt-3 text-muted-foreground">{page.cta.text}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Taller en Adeje, Tenerife Sur. Instalación o recogida a convenir.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <Button size="lg" nativeButton={false} render={<Link href="/#contacto" />}>
                Cuéntanoslo <ArrowRightIcon className="ml-1 size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<a href={whatsapp} target="_blank" rel="noopener noreferrer" />}
              >
                <MessageCircleIcon className="mr-1 size-4" /> WhatsApp
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<a href={mailtoUrl(page.cta.mailSubject, page.cta.whatsapp)} />}
              >
                <MailIcon className="mr-1 size-4" /> Email
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
