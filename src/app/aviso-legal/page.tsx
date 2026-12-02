import type { Metadata } from "next"

import { AvisoLegal } from "@/components/sites/roka/legal/aviso-legal"

export const metadata: Metadata = {
  title: "Aviso legal",
  robots: { index: false },
  alternates: { canonical: "/aviso-legal" },
}

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-32 pb-24">
      <AvisoLegal />
    </main>
  )
}
