"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDownIcon } from "lucide-react"
import { motion, useAnimationFrame } from "motion/react"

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
  const reduced = useRef<boolean | null>(null)
  const beams = useRef<Beam[]>(BEAMS.map((b) => ({ ...b })))

  useAnimationFrame((_, delta) => {
    if (reduced.current === null)
      reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced.current) return
    const dt = Math.min(delta, 100) / 1000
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
  })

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
      <motion.div
        className="pointer-events-none absolute top-24 right-4 hidden opacity-15 md:right-16 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <Image
          src="/badge-white.png"
          alt=""
          width={723}
          height={711}
          className="size-40 [animation:spin_30s_linear_infinite] lg:size-56"
        />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-6 rounded-full px-4 py-1 text-sm">
            Agencia creativa · Tenerife Sur
          </Badge>
        </motion.div>
        <h1 className="sr-only">
          Roka Creativa — Agencia de diseño gráfico, imprenta y desarrollo web en Tenerife Sur
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <Image
            src="/logo-white.png"
            alt="Roka Creativa"
            width={931}
            height={549}
            priority
            sizes="(max-width: 1024px) 576px, 672px"
            className="h-auto w-full max-w-xl lg:max-w-2xl"
          />
        </motion.div>
        <motion.p
          className="mt-8 max-w-xl text-lg text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          Diseño gráfico, imprenta, rotulación y desarrollo web. Transformamos tus ideas en
          riffs visuales que dejan huella.{" "}
          <span className="mt-2 block font-medium text-foreground">Let&apos;s Rock Your Brand 🤘</span>
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Button size="lg" nativeButton={false} render={<Link href="#trabajos" />}>
            Ver trabajos
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<Link href="#contacto" />}>
            Hablemos <ArrowDownIcon className="ml-1 size-4" />
          </Button>
        </motion.div>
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
