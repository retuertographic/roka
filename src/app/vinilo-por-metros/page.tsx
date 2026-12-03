import type { Metadata } from "next"

import { ViniloPage } from "@/components/sites/roka/vinilo/vinilo-page"

const description =
  "Monta tu vinilo impreso por metros online: rollos de 60, 100 o 130 cm, medidas en centímetros, PNG transparente a 150 ppp, laminado mate o brillo y corte de contorno en Adeje, Tenerife Sur."

export const metadata: Metadata = {
  title: { absolute: "Vinilo por metros | Roka Creativa — Vinilo impreso en Tenerife Sur" },
  description,
  alternates: { canonical: "/vinilo-por-metros" },
  openGraph: { title: "Vinilo por metros · Roka Creativa", description, url: "/vinilo-por-metros" },
}

export default function Page() {
  return <ViniloPage />
}
