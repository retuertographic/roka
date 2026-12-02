import Image from "next/image"
import Link from "next/link"

import { Reveal } from "./reveal"

/** Logos del carrusel infinito "Marcas que ya confían en Roka". */
const logos = [
  { nombre: "Helidream Helicopters", src: "/clientes/logos/helidream.png", alto: "h-28" },
  { nombre: "Naviera Armas", src: "/clientes/logos/naviera-armas.png", alto: "h-16" },
  { nombre: "Abama Resort", src: "/clientes/logos/abama.png", alto: "h-28" },
  { nombre: "H10 Hotels", src: "/clientes/logos/h10.png", alto: "h-16" },
  { nombre: "Barceló Teguise", src: "/clientes/logos/barcelo.png", alto: "h-16" },
  { nombre: "Super Llave", src: "/clientes/logos/super-llave.png", alto: "h-16" },
  { nombre: "Royal Hideaway Corales Resort", src: "/clientes/logos/royal-hideaway.png", alto: "h-16" },
  { nombre: "Jocar Rent a Car", src: "/clientes/logos/jocar.png", alto: "h-16" },
  { nombre: "León Tours", src: "/clientes/logos/leon-tours.png", alto: "h-16" },
  { nombre: "McDonald's", src: "/clientes/logos/mcdonalds.png", alto: "h-16" },
  { nombre: "Papagayo Beach Club", src: "/clientes/logos/papagayo.png", alto: "h-16" },
]

export function ClientesMarquee() {
  return (
    <section
      id="nuestros-clientes"
      className="w-full scroll-mt-20 border-y border-white/10 bg-white/[0.02] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
            Nuestros clientes
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Marcas que ya confían en Roka
          </h2>
        </Reveal>
        <Reveal className="mt-14">
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <ul className="flex w-max items-center gap-20 animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
              {[...logos, ...logos].map((l, i) => {
                const copia = i >= logos.length
                return (
                  <li key={i} aria-hidden={copia}>
                    <Link
                      href="/casos-de-exito"
                      title={l.nombre}
                      tabIndex={copia ? -1 : undefined}
                      className="block opacity-80 transition-opacity hover:opacity-100"
                    >
                      <Image
                        src={l.src}
                        alt={copia ? "" : `Logo de ${l.nombre}`}
                        width={280}
                        height={96}
                        className={`${l.alto} w-auto max-w-64 object-contain`}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
