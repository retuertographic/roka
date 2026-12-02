"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { gtag } from "./gtag"

const STORAGE_KEY = "roka-consent"

function updateConsent(granted: boolean) {
  const v = granted ? "granted" : "denied"
  gtag("consent", "update", {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: v,
  })
}

export function CookieBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(STORAGE_KEY)
    } catch {}
    if (stored === "granted") updateConsent(true)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage solo existe en cliente
    else if (!stored) setOpen(true)
  }, [])

  function choose(granted: boolean) {
    try {
      localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied")
    } catch {}
    updateConsent(granted)
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-background/95 p-4 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">
          Usamos cookies para medir nuestras campañas publicitarias (Google Ads). Puedes
          aceptarlas o rechazarlas — la web funciona igual.{" "}
          <Link href="/cookies" className="underline hover:text-foreground">
            Más información
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" onClick={() => choose(false)}>
            Rechazar
          </Button>
          <Button size="sm" onClick={() => choose(true)}>
            Aceptar
          </Button>
        </div>
      </div>
    </div>
  )
}
