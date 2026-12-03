"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronDownIcon, MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { NAV_LINKS, SERVICIOS_MENU } from "./nav-links"

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" aria-label="Roka Creativa — inicio">
          <Image
            src="/logo-white.png"
            alt="Roka Creativa"
            width={931}
            height={549}
            className="h-9 w-auto"
            priority
          />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {/* Desplegable de servicios: se abre al pasar el ratón o al enfocar con teclado */}
          <div className="group relative">
            <Link
              href="/servicios"
              className="flex items-center gap-1 text-sm text-muted-foreground transition-colors group-focus-within:text-foreground hover:text-foreground"
              aria-haspopup="true"
            >
              Servicios
              <ChevronDownIcon className="size-3.5 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute top-full left-1/2 w-80 -translate-x-1/2 pt-4 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-xl border border-white/10 bg-background/95 p-2 shadow-2xl backdrop-blur-md">
                {SERVICIOS_MENU.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-white/5 focus-visible:bg-white/5"
                    >
                      <span className="block text-sm font-medium">{s.label}</span>
                      <span className="block text-xs text-muted-foreground">{s.detail}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <Button size="sm" nativeButton={false} render={<Link href="/#contacto" />}>
            Hablemos
          </Button>
        </nav>
        <Sheet>
          <SheetTrigger
            className="md:hidden"
            render={
              <Button variant="ghost" size="icon" aria-label="Abrir menú">
                <MenuIcon className="size-5" />
              </Button>
            }
          />
          <SheetContent side="right" className="w-72 overflow-y-auto">
            <SheetTitle className="sr-only">Menú</SheetTitle>
            <nav aria-label="Menú móvil" className="mt-12 flex flex-col gap-5 px-4 pb-8">
              <p className="font-heading text-xs tracking-widest text-muted-foreground uppercase">Servicios</p>
              {SERVICIOS_MENU.map((s) => (
                <Link key={s.href} href={s.href} className="-mt-2 text-base font-medium">
                  {s.label}
                </Link>
              ))}
              <span className="h-px bg-white/10" />
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="text-lg font-medium">
                  {l.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
