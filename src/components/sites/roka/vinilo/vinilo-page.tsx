/* Página /vinilo-por-metros: presentación del estudio de vinilo (app estática en public/estudio-vinilo/). */
import Image from "next/image"
import { ArrowDownIcon, ArrowUpRightIcon, CheckIcon, DownloadIcon, MoveIcon, UploadIcon } from "lucide-react"

import { Reveal } from "../reveal"
import { SectionHeading } from "../section-heading"
import { Breadcrumbs } from "../tienda/breadcrumbs"
import { Faq } from "../tienda/faq"
import { OrderActions } from "../tienda/order-actions"
import { ViniloMockup } from "./vinilo-mockup"

/** Con index.html explícito para que abra también en `next dev`. */
const STUDIO_URL = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/estudio-vinilo/index.html`

const orderMessage =
  "Hola Roka Creativa, quiero consultar un pedido de vinilo impreso por metros. Voy a preparar mi plancha en el estudio online.\nAncho de rollo: (60 / 100 / 130 cm)\nLargo aproximado: \nLaminado: (mate / brillo / sin laminar)\nCorte de contorno: sí\nUso: (interior / exterior)\n¿Necesito ayuda con el diseño?: (sí / no)"

const steps = [
  {
    icon: UploadIcon,
    title: "Sube lo que imaginas.",
    text: "Añade tus PNG, JPG o WebP. Si ya tienes el diseño sin fondo, usa su PNG original: su contorno marca el corte.",
    detail: "Tus archivos, en tu navegador",
  },
  {
    icon: MoveIcon,
    title: "Dale su sitio.",
    text: "Elige un rollo de 60, 100 o 130 cm. Define las medidas en centímetros, duplica, gira y deja que el estudio lo distribuya.",
    detail: "Largo configurable · de 10 a 300 cm",
  },
  {
    icon: DownloadIcon,
    title: "Descarga. Y al taller.",
    text: "Exporta el PNG a 150 ppp y envíanoslo como documento por WhatsApp o correo. Lo revisamos contigo antes de imprimir.",
    detail: "El archivo original. Sin comprimir.",
  },
]

const specs = [
  { strong: "60 · 100 · 130 cm", text: "anchos de rollo" },
  { strong: "A tu medida", text: "tamaños, copias y giros" },
  { strong: "150 ppp", text: "PNG con transparencia" },
]

const usos = ["Escaparates", "Vehículos", "Pegatinas", "Paredes", "Interior", "Exterior"]

const vinilo = [
  { title: "Vinilo impreso", text: "Impresión a todo color en gran formato, sobre vinilo adhesivo de calidad para interior y exterior." },
  { title: "Laminado mate o brillo", text: "Una capa protectora contra roces, sol y lluvia. Mate para evitar reflejos, brillo para colores más vivos." },
  { title: "Corte de contorno", text: "Cortamos cada diseño siguiendo su forma. Por eso pedimos al menos 0,5 cm de separación entre diseños." },
]

const checks = [
  {
    title: "El fondo, transparente.",
    text: "El estudio no añade fondo. Si tu imagen lo tiene, se imprimirá: sube el diseño en PNG sin fondo, porque su contorno marca el corte.",
  },
  {
    title: "El tamaño, bien pensado.",
    text: "Revisa las medidas y los avisos de resolución. Ampliar una imagen no crea detalle nuevo.",
  },
  {
    title: "Cada diseño, con su espacio.",
    text: "Deja al menos 0,5 cm entre diseños y en el borde para el corte. El estudio avisa si se superponen.",
  },
]

const faqs = [
  {
    q: "¿Qué archivos puedo subir?",
    a: "PNG, JPG o WebP, de hasta 30 MB por imagen y 32 megapíxeles. El PNG transparente es la mejor opción si tu diseño ya está preparado. Las imágenes opacas conservan su fondo y se imprime tal cual; si no lo quieres, envíanos el PNG sin fondo o pídenos que lo preparemos.",
  },
  {
    q: "¿Qué anchos de vinilo hay?",
    a: "Puedes montar tu plancha en rollos de 60, 100 o 130 cm de ancho, con un largo de 10 a 300 cm. Cada diseño tiene sus propias medidas en centímetros y puedes duplicarlo, girarlo y distribuir las copias con separación y margen.",
  },
  {
    q: "¿Por qué el PNG sale a 150 ppp?",
    a: "Es la resolución estándar para vinilo impreso en gran formato: se ve nítido a la distancia normal de uso y mantiene el archivo manejable. Eso sí, ampliar una imagen pequeña no crea detalle nuevo. El estudio muestra la resolución de origen y avisa cuando es baja.",
  },
  {
    q: "¿Cómo os envío el archivo para imprimir?",
    a: "Descarga el PNG y adjúntalo como documento original por WhatsApp o a info@rokacreativa.com. No envíes una captura ni una imagen comprimida. Dinos el laminado (mate o brillo) y el uso; revisamos contigo el archivo, el presupuesto y el plazo antes de producir.",
  },
  {
    q: "¿Puedo continuar el montaje más tarde?",
    a: "Sí. En «Guía rápida» encontrarás «Guardar proyecto editable». El archivo incluye tus diseños, sus posiciones y el ancho de rollo; después puedes volver a abrirlo en el estudio. Cargar un archivo en el estudio no nos lo envía automáticamente.",
  },
]

function StudioLink({ children, variant = "solid" }: { children: React.ReactNode; variant?: "solid" | "outline" }) {
  return (
    <a
      href={STUDIO_URL}
      target="_blank"
      rel="noopener"
      className={
        variant === "solid"
          ? "inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-heading text-base font-semibold text-black transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          : "inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 font-heading text-base font-semibold transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      }
    >
      {children}
      <ArrowUpRightIcon className="size-5" />
    </a>
  )
}

export function ViniloPage() {
  return (
    <main className="flex-1 overflow-x-clip pt-16">
      <div className="mx-auto w-full max-w-6xl px-4 pt-8">
        <Breadcrumbs items={[{ label: "Vinilo por metros" }]} />
      </div>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-10 pb-20 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="flex items-center gap-3 font-heading text-sm tracking-widest text-muted-foreground uppercase">
            <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-black">Nuevo</span>
            Vinilo por metros
          </p>
          <h1 className="mt-5 font-heading text-5xl font-bold tracking-tight md:text-7xl">
            Tus diseños.
            <br />
            <span className="text-muted-foreground">Por metros.</span>
          </h1>
          <p className="mt-6 text-xl">
            Tú montas la plancha.
            <br />
            <strong>Nosotros imprimimos, laminamos y cortamos.</strong>
          </p>
          <p className="mt-4 max-w-lg text-muted-foreground">
            Estrenamos estudio online para preparar tu vinilo impreso por metros. Sube tus diseños, dales su tamaño y
            aprovecha cada centímetro del rollo.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <StudioLink>Montar mi vinilo</StudioLink>
            <a
              href="#como-funciona"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Así funciona <ArrowDownIcon className="size-4" />
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Sin instalar nada", "Desde tu navegador", "Interior y exterior"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckIcon className="size-4 text-foreground" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <ViniloMockup studioUrl={STUDIO_URL} />
      </section>

      <div className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3">
          {specs.map((s) => (
            <p key={s.strong} className="flex flex-col">
              <strong className="font-heading text-2xl font-bold tracking-tight">{s.strong}</strong>
              <span className="text-sm text-muted-foreground">{s.text}</span>
            </p>
          ))}
        </div>
      </div>

      <section id="como-funciona" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Del archivo al taller" title="Tu metro. A tu manera." />
          <p className="max-w-sm text-muted-foreground">
            Un espacio para todos tus diseños. Un archivo listo para enviarnos.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 80}>
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex items-center justify-between">
                  <step.icon className="size-6" aria-hidden="true" />
                  <span className="font-heading text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-8 font-heading text-xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                <span className="mt-6 font-heading text-xs tracking-widest text-muted-foreground uppercase">
                  {step.detail}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-24 lg:grid-cols-2">
          <Reveal>
            <Image
              src="/catalogo/servicios/vinilo.webp"
              alt="Rollo de vinilo impreso con pegatinas cortadas al contorno"
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading eyebrow="El material" title="Vinilo impreso. Listo para pegar." />
            <p className="mt-5 text-muted-foreground">
              Imprimimos tu plancha en vinilo adhesivo, la protegemos con laminado y cortamos cada diseño al contorno.
              Tú solo tienes que despegar y aplicar.
            </p>
            <ul className="mt-8 space-y-5">
              {vinilo.map((v) => (
                <li key={v.title} className="flex gap-4">
                  <CheckIcon className="mt-1 size-5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="block font-heading font-semibold">{v.title}</strong>
                    <span className="text-sm text-muted-foreground">{v.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Usos del vinilo">
              {usos.map((u) => (
                <li key={u} className="rounded-full border border-white/10 px-3 py-1 text-sm text-muted-foreground">
                  {u}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <StudioLink variant="outline">Probar el estudio</StudioLink>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-24 md:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="Un buen archivo, un buen comienzo" title="Antes de darle a imprimir." />
        <ul className="space-y-4">
          {checks.map((c) => (
            <li key={c.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <CheckIcon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <span>
                <strong className="block font-heading font-semibold">{c.title}</strong>
                <span className="text-sm text-muted-foreground">{c.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-24 md:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="Dudas pequeñas. Ideas grandes." title="Vamos por partes." />
        <Faq items={faqs} />
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-24">
        <div className="grid gap-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <p className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
              Espacio para tu próxima gran idea
            </p>
            <h2 className="mt-3 font-heading text-4xl font-bold tracking-tight md:text-5xl">
              ¿Montamos
              <br />
              <span className="text-muted-foreground">tu vinilo?</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Prepara tu archivo. Nosotros seguimos desde ahí. Recogida en nuestro taller de Adeje o entrega a convenir.
            </p>
          </div>
          <div className="space-y-5">
            <StudioLink>Abrir el estudio</StudioLink>
            <OrderActions
              message={orderMessage}
              subject="Vinilo por metros"
              note="Presupuesto y plazo a confirmar con Roka Creativa. Precios sin IGIC."
            />
          </div>
        </div>
      </section>
    </main>
  )
}
