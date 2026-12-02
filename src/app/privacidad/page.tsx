import type { Metadata } from "next"

import { Privacidad } from "@/components/sites/roka/legal/privacidad"

export const metadata: Metadata = {
  title: "Política de privacidad",
  robots: { index: false },
  alternates: { canonical: "/privacidad" },
}

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-32 pb-24">
      <Privacidad />
    </main>
  )
}
