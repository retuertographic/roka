import Image from "next/image"
import Link from "next/link"
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { Separator } from "@/components/ui/separator"
import { PhoneLink } from "./phone-link"

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/logo-white.png" alt="Roka Creativa" width={931} height={549} className="h-12 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Agencia de diseño, imprenta y desarrollo web en Tenerife Sur. Más de una década haciendo que las marcas suenen fuerte.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="https://www.instagram.com/rokacreativa" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground transition-colors hover:text-foreground">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
                </svg>
              </a>
              <a href="https://www.facebook.com/rokacreativa" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground transition-colors hover:text-foreground">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="https://wa.me/34605620857" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-muted-foreground transition-colors hover:text-foreground">
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07a8.2 8.2 0 0 1-2.4-1.48 9 9 0 0 1-1.66-2.07c-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2-1.42.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 1 1 8.38 4.63zM12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9C23.94 5.34 18.6 0 12.05 0z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h2 className="font-heading text-sm font-semibold tracking-widest uppercase">Servicios</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/diseno-grafico" className="transition-colors hover:text-foreground">Diseño gráfico & Branding</Link>
              </li>
              <li>
                <Link href="/soportes-publicitarios" className="transition-colors hover:text-foreground">Soportes publicitarios</Link>
              </li>
              <li>
                <Link href="/rotulacion" className="transition-colors hover:text-foreground">Rotulación y publicidad</Link>
              </li>
              <li>
                <Link href="/imprenta" className="transition-colors hover:text-foreground">Imprenta</Link>
              </li>
              <li>
                <Link href="/vinilo-por-metros" className="transition-colors hover:text-foreground">Vinilo por metros</Link>
              </li>
              <li>
                <Link href="/servicios" className="transition-colors hover:text-foreground">Todos los servicios</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-sm font-semibold tracking-widest uppercase">Empresa</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/trabajos" className="transition-colors hover:text-foreground">Trabajos</Link>
              </li>
              <li>
                <Link href="/servicios" className="transition-colors hover:text-foreground">Servicios</Link>
              </li>
              <li>
                <Link href="/casos-de-exito" className="transition-colors hover:text-foreground">Casos de éxito</Link>
              </li>
              <li>
                <Link href="/#contacto" className="transition-colors hover:text-foreground">Contacto</Link>
              </li>
              <li>
                <Link href="/#" className="transition-colors hover:text-foreground">Sobre nosotros</Link>
              </li>
              <li>
                <Link href="/#contacto" className="transition-colors hover:text-foreground">Presupuesto sin compromiso</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-sm font-semibold tracking-widest uppercase">Contacto</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0" />
                <span>
                  Calle Tagara, 16 Local 7
                  <br />
                  38670 Adeje, Tenerife
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="size-4 shrink-0" />
                <PhoneLink className="hover:text-foreground">+34 605 620 857</PhoneLink>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="size-4 shrink-0" />
                <a href="mailto:info@rokacreativa.com" className="hover:text-foreground">info@rokacreativa.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 size-4 shrink-0" />
                <span>Lun–Vie · 9:00–17:00</span>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-10 bg-white/10" />
        <div className="flex flex-col justify-between gap-3 text-xs text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()}
            {" Roka Creativa SL · Adeje, Tenerife · Let's Rock Your Brand 🤘"}
          </p>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="/aviso-legal" className="hover:text-foreground">Aviso legal</Link>
            <Link href="/privacidad" className="hover:text-foreground">Privacidad</Link>
            <Link href="/cookies" className="hover:text-foreground">Cookies</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
