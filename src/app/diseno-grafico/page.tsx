import { disenoPage } from "@/components/sites/roka/servicio-page/content"
import { ServicioPage, servicioMetadata } from "@/components/sites/roka/servicio-page/servicio-page"

export const metadata = servicioMetadata(disenoPage)

export default function DisenoGraficoPage() {
  return <ServicioPage page={disenoPage} />
}
