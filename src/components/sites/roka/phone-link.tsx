"use client"

import { CONVERSIONS, gtag } from "./gtag"

/** Enlace tel: que registra la conversión de llamada en Google Ads. */
export function PhoneLink({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <a
      href="tel:+34605620857"
      className={className}
      onClick={() => gtag("event", "conversion", { send_to: CONVERSIONS.telefono })}
    >
      {children}
    </a>
  )
}
