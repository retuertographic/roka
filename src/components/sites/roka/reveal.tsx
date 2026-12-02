"use client"

import { useEffect, useRef } from "react"

/**
 * Aparición suave al entrar en pantalla (una sola vez).
 *
 * El HTML del servidor se pinta visible: solo se ocultan, tras hidratar, los bloques
 * que aún quedan por debajo del pliegue. Así lo que se ve al cargar no espera al JS
 * (mejor LCP) y sin JavaScript todo el contenido sigue siendo visible.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top < window.innerHeight - 80) return
    el.dataset.reveal = "hidden"
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.reveal = "in"
        io.disconnect()
      },
      { rootMargin: "0px 0px -80px 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  )
}
