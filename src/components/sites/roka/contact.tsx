"use client"

import { useState } from "react"
import Link from "next/link"
import { AtSignIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CONVERSIONS, gtag } from "./gtag"
import { PhoneLink } from "./phone-link"
import { Reveal } from "./reveal"

type Status = "idle" | "sending" | "ok" | "mail" | "error"

// En GitHub Pages no hay servidor: el formulario abre el programa de correo del visitante.
const STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1"

export function Contact() {
  const [status, setStatus] = useState<Status>("idle")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.website) return setStatus("ok")
    if (STATIC) {
      const body = `${data.message}\n\n${data.name} · ${data.email}`
      window.location.href = `mailto:info@rokacreativa.com?subject=${encodeURIComponent(
        `Contacto web — ${data.name}`
      )}&body=${encodeURIComponent(body)}`
      setStatus("mail")
      return
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setStatus("ok")
      form.reset()
      gtag("event", "conversion", { send_to: CONVERSIONS.contacto })
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contacto" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
            Contacto
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold tracking-tight md:text-5xl">
            ¿Subimos el volumen de tu marca?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Cuéntanos tu proyecto y te respondemos en menos de 24h.
          </p>
          <ul className="mt-10 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MailIcon className="size-4 text-muted-foreground" />
              <a href="mailto:info@rokacreativa.com" className="hover:underline">
                info@rokacreativa.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon className="size-4 text-muted-foreground" />
              <PhoneLink className="hover:underline">+34 605 620 857</PhoneLink>
            </li>
            <li className="flex items-center gap-3">
              <AtSignIcon className="size-4 text-muted-foreground" />
              <a
                href="https://www.instagram.com/rokacreativa"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                @rokacreativa
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <span>Calle Tagara, 16 Local 7 · Residencial Las Torres · 38670 Adeje, Tenerife</span>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <form onSubmit={onSubmit} className="space-y-4">
            <Input
              name="name"
              placeholder="Tu nombre"
              aria-label="Tu nombre"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
            />
            <Input
              name="email"
              type="email"
              placeholder="Tu email"
              aria-label="Tu email"
              autoComplete="email"
              required
              maxLength={200}
            />
            <Textarea
              name="message"
              placeholder="Cuéntanos tu proyecto…"
              aria-label="Cuéntanos tu proyecto"
              required
              minLength={10}
              maxLength={2000}
              rows={6}
            />
            {/* Honeypot anti-spam: invisible para personas, los bots lo rellenan. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
            />
            <label className="flex items-start gap-2 text-sm text-muted-foreground">
              <input type="checkbox" name="privacy" required className="mt-1 accent-foreground" />
              <span>
                He leído y acepto la{" "}
                <Link href="/privacidad" className="underline hover:text-foreground">
                  política de privacidad
                </Link>
              </span>
            </label>
            <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
              {status === "sending" ? "Enviando…" : "Enviar mensaje"}
            </Button>
            {status === "ok" && (
              <p className="text-sm text-muted-foreground" role="status">
                ¡Mensaje recibido! Te contactamos pronto. 🤘
              </p>
            )}
            {status === "mail" && (
              <p className="text-sm text-muted-foreground" role="status">
                Te hemos abierto tu programa de correo con el mensaje listo: solo tienes que
                enviarlo. Si no se abre, escríbenos a info@rokacreativa.com
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-destructive" role="alert">
                Algo falló. Escríbenos a info@rokacreativa.com
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
