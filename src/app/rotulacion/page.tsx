import { rotulacionPage } from "@/components/sites/roka/servicio-page/content"
import { ServicioPage, servicioMetadata } from "@/components/sites/roka/servicio-page/servicio-page"

export const metadata = servicioMetadata(rotulacionPage)

export default function RotulacionPage() {
  return <ServicioPage page={rotulacionPage} />
}
