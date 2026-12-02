import { NextResponse } from "next/server"

/**
 * Recibe el formulario de contacto y lo reenvía por email con Resend
 * (https://resend.com), igual que la web original.
 *
 * Variables de entorno:
 *   RESEND_API_KEY   clave de Resend (obligatoria en producción)
 *   CONTACT_TO       destinatario (por defecto info@rokacreativa.com)
 *   CONTACT_FROM     remitente verificado en Resend
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 })
  }

  const name = String(body.name ?? "").trim()
  const email = String(body.email ?? "").trim()
  const message = String(body.message ?? "").trim()

  // Honeypot: si viene relleno es un bot; respondemos OK sin enviar nada.
  if (body.website) return NextResponse.json({ ok: true })

  if (
    name.length < 2 || name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 ||
    message.length < 10 || message.length > 2000 ||
    !body.privacy
  ) {
    return NextResponse.json({ error: "Datos no válidos" }, { status: 422 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY no configurada; mensaje no enviado:", { name, email })
    return NextResponse.json({ error: "Email no configurado" }, { status: 503 })
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Web Roka Creativa <web@rokacreativa.com>",
      to: [process.env.CONTACT_TO ?? "info@rokacreativa.com"],
      reply_to: email,
      subject: `Nuevo mensaje de ${name} desde la web`,
      text: `Nombre: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  })

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text())
    return NextResponse.json({ error: "No se pudo enviar" }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
