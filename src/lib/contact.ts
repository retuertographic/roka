/** Datos de contacto de Roka Creativa y enlaces de pedido (WhatsApp / email). */
export const CONTACT = {
  phone: "+34 605 620 857",
  whatsapp: "34605620857",
  email: "info@rokacreativa.com",
} as const

export const whatsappUrl = (message: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`

export const mailtoUrl = (subject: string, body: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" })

/** Céntimos → "1.234,50 €". */
export const formatCents = (cents: number) => euros.format(cents / 100)

export const formatNumber = (n: number) => new Intl.NumberFormat("es-ES").format(n)
