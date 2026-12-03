"use client"

import { useMemo, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import { ExpandIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CATEGORIAS, CATEGORIA_LABEL, type Categoria, type Trabajo } from "./data/trabajos"
import { TrabajoLightbox } from "./trabajo-lightbox"

/** Fotos visibles al entrar y en cada «Mostrar más». */
const PAGE = 12

/* La categoría activa vive en el hash (/trabajos#vinilos): así siguen funcionando los enlaces
   del resto de la web y el HTML estático trae la rejilla completa con «Todos». */
const listeners = new Set<() => void>()
function subscribe(cb: () => void) {
  listeners.add(cb)
  window.addEventListener("hashchange", cb)
  return () => {
    listeners.delete(cb)
    window.removeEventListener("hashchange", cb)
  }
}
const readHash = () => decodeURIComponent(window.location.hash.slice(1))
const isCategoria = (v: string): v is Categoria => (CATEGORIAS as readonly string[]).includes(v)

function setHash(cat: Categoria | null) {
  const { pathname, search } = window.location
  window.history.replaceState(null, "", `${pathname}${search}${cat ? `#${cat}` : ""}`)
  listeners.forEach((l) => l())
}

/** «Todos»: categorías intercaladas (destacados primero dentro de cada una) para que las primeras fotos sean variadas. */
function mezcla(trabajos: Trabajo[]) {
  const colas = CATEGORIAS.map((c) => {
    const items = trabajos.filter((t) => t.categoria === c)
    return [...items.filter((t) => t.featured), ...items.filter((t) => !t.featured)]
  })
  const out: Trabajo[] = []
  for (let i = 0; colas.some((q) => i < q.length); i++) {
    for (const q of colas) if (i < q.length) out.push(q[i])
  }
  return out
}

/** Portfolio con filtro por categoría, carga progresiva («Mostrar más») y visor navegable (← →). */
export function TrabajosGallery({ trabajos }: { trabajos: Trabajo[] }) {
  const hash = useSyncExternalStore(subscribe, readHash, () => "")
  const active = isCategoria(hash) ? hash : null

  const todos = useMemo(() => mezcla(trabajos), [trabajos])
  const items = useMemo(
    () => (active ? trabajos.filter((t) => t.categoria === active) : todos),
    [active, trabajos, todos]
  )

  // El número visible se reinicia al cambiar de filtro.
  const [page, setPage] = useState<{ key: string; count: number }>({ key: "", count: PAGE })
  const key = active ?? ""
  const count = page.key === key ? page.count : PAGE
  const shown = items.slice(0, count)
  const remaining = items.length - shown.length

  const [index, setIndex] = useState<number | null>(null)
  const n = items.length
  const prev = () => setIndex((i) => (i === null ? i : (i + n - 1) % n))
  const next = () => setIndex((i) => (i === null ? i : (i + 1) % n))

  const chips: { id: Categoria | null; label: string; count: number }[] = [
    { id: null, label: "Todos", count: trabajos.length },
    ...CATEGORIAS.map((c) => ({
      id: c,
      label: CATEGORIA_LABEL[c],
      count: trabajos.filter((t) => t.categoria === c).length,
    })).filter((c) => c.count > 0),
  ]

  return (
    <section aria-label="Galería de trabajos" className="mx-auto w-full max-w-6xl px-4 pt-4 pb-24">
      <div
        role="group"
        aria-label="Filtrar trabajos por categoría"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {chips.map((chip) => {
          const pressed = active === chip.id
          return (
            <button
              key={chip.id ?? "todos"}
              type="button"
              aria-pressed={pressed}
              onClick={() => {
                setPage({ key: chip.id ?? "", count: PAGE })
                setHash(chip.id)
              }}
              className={cn(
                "relative inline-flex min-h-11 flex-none items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                pressed
                  ? "border-foreground bg-foreground text-background"
                  : "border-white/15 bg-white/[0.03] text-foreground hover:border-white/40"
              )}
            >
              {chip.label}
              <span
                aria-hidden="true"
                className={cn(
                  "min-w-6 rounded-full px-1.5 text-center text-xs tabular-nums",
                  pressed ? "bg-background/15" : "bg-white/10 text-muted-foreground"
                )}
              >
                {chip.count}
              </span>
              <span className="sr-only"> ({chip.count} trabajos)</span>
            </button>
          )
        })}
      </div>

      <p role="status" className="mt-4 text-sm text-muted-foreground">
        {active ? `${CATEGORIA_LABEL[active]} · ` : ""}
        Mostrando {shown.length} de {items.length} {items.length === 1 ? "trabajo" : "trabajos"}
      </p>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((t, i) => (
          <li key={t.image}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ampliar: ${t.title}`}
              className="group block w-full cursor-zoom-in text-left focus-visible:outline-none"
            >
              <span className="relative block aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background">
                <Image
                  src={t.image}
                  alt={t.alt}
                  fill
                  sizes="(max-width: 768px) 46vw, (max-width: 1024px) 31vw, 270px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-black/70 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <ExpandIcon className="size-4" />
                </span>
              </span>
              <span className="mt-2.5 grid gap-0.5 px-0.5">
                <strong className="font-heading text-sm leading-snug font-semibold sm:text-[15px]">
                  {t.title}
                </strong>
                <span className="text-xs text-muted-foreground">
                  {[t.cliente, active ? null : CATEGORIA_LABEL[t.categoria]].filter(Boolean).join(" · ")}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {remaining > 0 && (
        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            onClick={() => setPage({ key, count: count + PAGE })}
          >
            <PlusIcon className="mr-1 size-4" />
            Mostrar más
            <span className="ml-1 text-muted-foreground">({remaining})</span>
          </Button>
        </div>
      )}

      <TrabajoLightbox
        wide
        trabajo={index === null ? null : items[index]}
        onClose={() => setIndex(null)}
        onPrev={prev}
        onNext={next}
      />
    </section>
  )
}
