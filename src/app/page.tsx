import type { Metadata } from "next"

import { CasosHome } from "@/components/sites/roka/casos-home"
import { ClientesMarquee } from "@/components/sites/roka/clientes-marquee"
import { Contact } from "@/components/sites/roka/contact"
import { Hero } from "@/components/sites/roka/hero"
import { Portfolio } from "@/components/sites/roka/portfolio"
import { Services } from "@/components/sites/roka/services"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <Portfolio />
      <CasosHome />
      <ClientesMarquee />
      <Contact />
    </main>
  )
}
