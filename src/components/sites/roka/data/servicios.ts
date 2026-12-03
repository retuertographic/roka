import {
  CarFrontIcon,
  FlagIcon,
  GiftIcon,
  GlobeIcon,
  MegaphoneIcon,
  PaletteIcon,
  PrinterIcon,
  ShirtIcon,
  StickerIcon,
  type LucideIcon,
} from "lucide-react"

import type { Categoria } from "./trabajos"

export type Servicio = {
  icon: LucideIcon
  titulo: string
  resumen: string
  detalle: string
  incluye: string[]
  /** Categorías del portfolio que ilustran el servicio. */
  categorias: Categoria[]
  /** Página propia del servicio (con precios o más detalle), si existe. */
  pagina?: { href: string; label: string }
}

export const servicios: Servicio[] = [
  {
    icon: PaletteIcon,
    titulo: "Diseño gráfico & Branding",
    pagina: { href: "/diseno-grafico", label: "Ver diseño gráfico" },
    resumen: "Logotipos, identidad visual y piezas gráficas que impactan.",
    detalle:
      "Tu marca es lo primero que la gente ve y lo último que olvida. Creamos o renovamos tu identidad completa: el logotipo, los colores, las tipografías y las normas de uso, para que todo lo tuyo — desde la tarjeta hasta la furgoneta — se reconozca al primer golpe de vista.",
    incluye: [
      "Logotipos y rediseños",
      "Identidad visual completa",
      "Papelería corporativa",
      "Manual de marca",
    ],
    categorias: ["branding"],
  },
  {
    icon: PrinterIcon,
    titulo: "Imprenta",
    pagina: { href: "/imprenta", label: "Ver precios de imprenta" },
    resumen: "Todo lo que necesites imprimir, en alta calidad.",
    detalle:
      "Del diseño al papel sin intermediarios. Cuidamos el acabado (laminados, troqueles, gramajes) porque una pieza bien impresa habla bien de tu negocio antes de que abras la boca.",
    incluye: [
      "Folletos / Flyers",
      "Pósters",
      "Menús",
      "Invitaciones de bodas y eventos",
      "Carpetas",
      "Talonarios",
    ],
    categorias: ["imprenta"],
  },
  {
    icon: StickerIcon,
    titulo: "Cartelería",
    pagina: { href: "/vinilo-por-metros", label: "Pedir vinilo por metros" },
    resumen: "Carteles y soportes que hablan fuerte y claro.",
    detalle:
      "Desde un cartel para tu mostrador hasta la lona de una fachada entera o un rótulo luminoso que se vea de noche: diseñamos, imprimimos e instalamos, sin que tengas que coordinar a nadie más.",
    incluye: [
      "Carteles publicitarios",
      "Lonas",
      "Banners",
      "Pósters",
      "Rótulos luminosos",
    ],
    categorias: ["carteleria", "lonas-vallas", "vinilos"],
  },
  {
    icon: CarFrontIcon,
    titulo: "Rotulación",
    pagina: { href: "/rotulacion", label: "Ver rotulación y publicidad" },
    resumen: "Vehículos, locales y fachadas que no pasan desapercibidos.",
    detalle:
      "Tu vehículo o tu local trabajan de valla publicitaria las 24 horas si van bien vestidos. Rotulamos coches, furgonetas, flotas — y hasta helicópteros — además de fachadas, interiores y señalética completa.",
    incluye: [
      "Vinilos impresos",
      "Vinilos de corte",
      "Lonas pequeño y gran formato",
      "Pegatinas",
      "Decoración corporativa",
      "Logos en relieve",
      "Letras corpóreas con y sin iluminación",
      "Señalética",
      "Cajones luminosos",
      "Cajones de composite",
      "Rotulación de vehículos y flotas",
    ],
    categorias: ["rotulacion-vehiculos", "rotulos-fachada"],
  },
  {
    icon: FlagIcon,
    titulo: "Soportes & Displays",
    pagina: { href: "/soportes-publicitarios", label: "Ver soportes publicitarios" },
    resumen:
      "Tu marca plantada donde haga falta: ferias, eventos y punto de venta.",
    detalle:
      "Material portátil y de exposición para que tu negocio destaque en cualquier evento, feria o local: se monta en minutos y se reutiliza mil veces.",
    incluye: ["Banderas y bases", "Banners", "Caballetes", "Mostradores", "Roll up"],
    categorias: ["soportes-displays"],
  },
  {
    icon: ShirtIcon,
    titulo: "Textil",
    resumen: "Tu equipo, uniformado con tu marca.",
    detalle:
      "Impresión y bordado sobre textil: desde las camisetas de un evento hasta el uniforme diario de tu plantilla. Tu marca, puesta — literalmente.",
    incluye: ["Camisetas", "Uniformes", "Bolsas de tela", "Bordados"],
    categorias: ["textil"],
  },
  {
    icon: GiftIcon,
    titulo: "Merchandising",
    resumen: "Objetos que la gente usa a diario, con tu logo delante.",
    detalle:
      "El regalo promocional que no acaba en un cajón: material útil y personalizado que mantiene tu marca en la mesa (y en la mano) de tus clientes.",
    incluye: [
      "Sellos personalizados",
      "Llaveros",
      "Bolígrafos",
      "Agendas",
      "Lanyards",
      "Placas",
    ],
    categorias: ["merchandising"],
  },
  {
    icon: GlobeIcon,
    titulo: "Desarrollo web & Apps",
    resumen: "Webs y aplicaciones a medida que cautivan.",
    detalle:
      "Diseñamos y programamos tu presencia digital: webs corporativas, tiendas online y aplicaciones a medida, optimizadas para móvil y para que Google te encuentre en Tenerife. Y si quieres ir más allá, digitalizamos tu espacio en 3D con realidad virtual para ofrecer visitas virtuales.",
    incluye: [
      "Webs corporativas y tiendas online",
      "Aplicaciones a medida",
      "SEO local",
      "Visitas virtuales 3D / VR",
    ],
    categorias: ["web-apps", "3d-vr"],
  },
  {
    icon: MegaphoneIcon,
    titulo: "Marketing & Publicidad",
    resumen: "Estrategias que ponen tu negocio en el escenario.",
    detalle:
      "De poco sirve el mejor diseño si nadie lo ve. Planificamos campañas de publicidad exterior (vallas, lonas, mupis), material promocional y acciones para redes sociales, coordinadas con tu imagen de marca para que cada euro invertido sume.",
    incluye: [
      "Campañas de publicidad exterior",
      "Gráficas para redes sociales",
      "Lanzamientos y promociones",
    ],
    categorias: ["lonas-vallas", "carteleria"],
  },
]

/** Tarjetas de la home: título y texto corto propios, enlazadas a un servicio. */
export const serviciosHome = [
  {
    servicio: "Diseño gráfico & Branding",
    title: "Diseño gráfico & Branding",
    description: "Logotipos, identidad visual y piezas gráficas que impactan.",
  },
  {
    servicio: "Cartelería",
    title: "Cartelería & Vinilos",
    description:
      "Rótulos y vinilos que hablan fuerte y claro, capturando todas las miradas.",
  },
  {
    servicio: "Rotulación",
    title: "Rotulación",
    description:
      "Rotulación de vehículos, locales y escaparates que no pasan desapercibidos.",
  },
  {
    servicio: "Imprenta",
    title: "Imprenta",
    description: "Flyers, menús, tarjetas y todo lo que necesites en alta calidad.",
  },
  {
    servicio: "Desarrollo web & Apps",
    title: "Desarrollo web",
    description:
      "Desde tiendas online hasta webs que cautivan. Diseño, funcionalidad y experiencia.",
  },
  {
    servicio: "Marketing & Publicidad",
    title: "Marketing & Publicidad",
    description: "Estrategias que ponen tu negocio en el centro del escenario.",
  },
]
