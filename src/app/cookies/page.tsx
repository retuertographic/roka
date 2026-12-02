import type { Metadata } from "next"

import { Cookies } from "@/components/sites/roka/legal/cookies"

export const metadata: Metadata = {
  title: "Política de cookies",
  robots: { index: false },
  alternates: { canonical: "/cookies" },
}

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-32 pb-24">
      <Cookies />
    </main>
  )
}
