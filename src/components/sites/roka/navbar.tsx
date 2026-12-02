"use client"

import Image from "next/image"
import Link from "next/link"
import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const links = [
  { href: "/servicios", label: "Servicios" },
  { href: "/trabajos", label: "Trabajos" },
  { href: "/casos-de-exito", label: "Casos de éxito" },
  { href: "/#contacto", label: "Contacto" },
]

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
          {links.map((l) => (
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
          <SheetContent side="right" className="w-64">
            <SheetTitle className="sr-only">Menú</SheetTitle>
            <nav aria-label="Menú móvil" className="mt-12 flex flex-col gap-6 px-4">
              {links.map((l) => (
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
