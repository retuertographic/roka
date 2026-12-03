"use client"

import { MailIcon, MessageCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { mailtoUrl, whatsappUrl } from "@/lib/contact"
import { CONVERSIONS, gtag } from "../gtag"

/**
 * Cierre de los configuradores: Roka no tiene carrito, el pedido se envía por WhatsApp
 * o email con el resumen de la configuración ya escrito.
 */
export function OrderActions({
  message,
  subject,
  disabled = false,
  note = "Precios sin IGIC. Confirmamos diseño, plazo y entrega antes de producir.",
}: {
  message: string
  subject: string
  disabled?: boolean
  note?: string
}) {
  const track = () => gtag("event", "conversion", { send_to: CONVERSIONS.contacto })
  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <Button
          size="lg"
          disabled={disabled}
          nativeButton={false}
          render={
            <a
              href={disabled ? undefined : whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={track}
              aria-disabled={disabled || undefined}
            />
          }
        >
          <MessageCircleIcon className="mr-1 size-4" /> Pedir por WhatsApp
        </Button>
        <Button
          size="lg"
          variant="outline"
          disabled={disabled}
          nativeButton={false}
          render={
            <a
              href={disabled ? undefined : mailtoUrl(subject, message)}
              onClick={track}
              aria-disabled={disabled || undefined}
            />
          }
        >
          <MailIcon className="mr-1 size-4" /> Pedir por email
        </Button>
      </div>
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
    </div>
  )
}
