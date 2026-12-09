"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDownIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type Beam = { axis: "x" | "y"; lane: number; pos: number; speed: number; opacity: number }

const GRID = 72

const BEAMS: Beam[] = [
  { axis: "x", lane: 216, pos: -180, speed: 260, opacity: 0.6 },
  { axis: "x", lane: 576, pos: -700, speed: 170, opacity: 0.4 },
  { axis: "y", lane: 360, pos: -350, speed: 200, opacity: 0.5 },
  { axis: "y", lane: 936, pos: -900, speed: 150, opacity: 0.35 },
  { axis: "x", lane: 792, pos: -1300, speed: 210, opacity: 0.3 },
]

/** Rejilla que se desplaza en diagonal con "haces" de luz recorriendo sus líneas. */
function GridBeams() {
  const gridRef = useRef<HTMLDivElement>(null)
  const beamRefs = useRef<(HTMLSpanElement | null)[]>([])
  const offset = useRef(0)
  const beams = useRef<Beam[]>(BEAMS.map((b) => ({ ...b })))

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    let prev = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - prev, 100) / 1000
      prev = now
      offset.current += 8 * dt
      const o = offset.current % GRID
      if (gridRef.current) gridRef.current.style.backgroundPosition = `${o}px ${o}px`
      beams.current.forEach((b, i) => {
        const el = beamRefs.current[i]
        if (!el) return
        b.pos += b.speed * dt
        b.lane += 8 * dt
        const along = b.axis === "x" ? window.innerWidth : window.innerHeight
        const across = b.axis === "x" ? window.innerHeight : window.innerWidth
        if (b.pos > along + 180 || b.lane > across + GRID) {
          b.pos = -180 - 600 * Math.random()
          b.lane =
            GRID * (1 + Math.floor(Math.random() * Math.max(1, Math.floor(across / GRID) - 1))) + o
        }
        el.style.transform =
          b.axis === "x" ? `translate(${b.pos}px, ${b.lane}px)` : `translate(${b.lane}px, ${b.pos}px)`
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        ref={gridRef}
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: `${GRID}px ${GRID}px`,
        }}
      />
      {BEAMS.map((b, i) => (
        <span
          key={i}
          ref={(el) => {
            beamRefs.current[i] = el
          }}
          className={b.axis === "x" ? "beam-x" : "beam-y"}
          style={{ opacity: b.opacity, top: 0, left: 0 }}
        />
      ))}
    </div>
  )
}

const marquee = [
  "Diseño gráfico",
  "Cartelería",
  "Vinilos",
  "Rotulación",
  "Imprenta",
  "Desarrollo web",
  "Branding",
  "Marketing",
]

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-hidden pt-16">
      <GridBeams />
      <div
        className="animate-glow pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 30% 40%, oklch(0.985 0 0), transparent 70%)",
        }}
      />
      <div className="hero-fade pointer-events-none absolute top-24 right-4 hidden opacity-15 md:right-16 md:block">
        <Image
          src="/badge-white.png"
          alt=""
          width={723}
          height={711}
          className="size-40 [animation:spin_30s_linear_infinite] lg:size-56"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4">
        <div className="hero-in">
          <Badge variant="outline" className="mb-6 rounded-full px-4 py-1 text-sm">
            Agencia creativa · Tenerife Sur
          </Badge>
        </div>
        <h1 className="sr-only">
          Roka Creativa — Agencia de diseño gráfico, imprenta y desarrollo web en Tenerife Sur
        </h1>
        <div className="hero-in [--hero-d:0.15s] [--hero-t:0.8s] [--hero-y:60px]">
          <Image
            src="/logo-white.png"
            alt="Roka Creativa"
            width={931}
            height={549}
            priority
            sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 576px, 672px"
            className="h-auto w-full max-w-xl lg:max-w-2xl"
          />
        </div>
        <p className="hero-in mt-8 max-w-xl text-lg text-muted-foreground [--hero-d:0.55s]">
          Diseño gráfico, imprenta, rotulación y desarrollo web. Transformamos tus ideas en
          riffs visuales que dejan huella.{" "}
          <span className="mt-2 block font-medium text-foreground">Let&apos;s Rock Your Brand 🤘</span>
        </p>
        <p className="hero-in mt-6 inline-block rounded-md border border-yellow-400/40 bg-black px-4 py-2 text-base font-bold text-yellow-400 [--hero-d:0.62s]">
          ¡Hola, Karen! Te deseamos mucha suerte en todos tus proyectos. 🤘
        </p>
        <div className="hero-in mt-10 flex flex-wrap gap-4 [--hero-d:0.7s]">
          <Button size="lg" nativeButton={false} render={<Link href="#trabajos" />}>
            Ver trabajos
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<Link href="#contacto" />}>
            Hablemos <ArrowDownIcon className="ml-1 size-4" />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-0 w-full overflow-hidden border-t border-white/10 py-4">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...marquee, ...marquee].map((item, i) => (
            <span
              key={i}
              aria-hidden={i >= marquee.length || undefined}
              className="font-heading text-sm tracking-widest text-muted-foreground uppercase"
            >
              {item} <span className="ml-10 select-none">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
