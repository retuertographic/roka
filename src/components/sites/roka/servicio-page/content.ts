// Contenido de las páginas de servicio /rotulacion y /diseno-grafico.

import type { Categoria } from "../data/trabajos"

export type ServicioLink = { label: string; href: string; text?: string }

/** Bloque de lista visible (qué enviarnos, cómo medir…). */
export type ServicioBloque = {
  eyebrow: string
  title: string
  intro?: string
  items: string[]
}

export type ServicioComparativa = {
  eyebrow: string
  title: string
  intro?: string
  headers: [string, string, string]
  rows: [string, string, string][]
}

export type ServicioPageData = {
  path: string
  crumb: string
  metaTitle: string
  metaDescription: string
  ogTitle: string
  /** Nombre y tipo del nodo `Service` del JSON-LD. */
  serviceName: string
  serviceType: string
  /** Parte descriptiva del H1 (con la palabra clave), con aspecto de antetítulo. */
  h1: string
  /** Lema grande: dos frases cortas. */
  punchline: [string, string]
  intro: string
  image: { src: string; alt: string }
  incluye: string[]
  storyEyebrow: string
  story: { title: string; text: string }[]
  bloques?: ServicioBloque[]
  comparativa?: ServicioComparativa
  /** Galería «Salido de nuestro taller» con trabajos reales de Roka. */
  trabajos: { categorias: Categoria[]; limit: number; title: string; intro: string }
  proceso: { title: string; text: string }[]
  faqs: { q: string; a: string }[]
  related: ServicioLink[]
  cta: { title: string; text: string; whatsapp: string; mailSubject: string }
}

const VECTORIAL = "PDF vectorial, SVG, AI o EPS"

const related = {
  imprenta: {
    label: "Imprenta",
    href: "/imprenta",
    text: "Flyers, tarjetas, cartas y menús con el mismo cuidado.",
  },
  soportes: {
    label: "Soportes publicitarios",
    href: "/soportes-publicitarios",
    text: "Lonas, roll-ups, banderas y cartón pluma a tu medida.",
  },
  vinilo: {
    label: "Vinilo por metros",
    href: "/vinilo-por-metros",
    text: "Vinilo impreso o de corte, calculado al centímetro.",
  },
  diseno: {
    label: "Diseño gráfico e identidad",
    href: "/diseno-grafico",
    text: "Logotipo, colores y archivos listos para producir.",
  },
  rotulacion: {
    label: "Rotulación y publicidad",
    href: "/rotulacion",
    text: "Vehículos, fachadas, escaparates y señalética.",
  },
  servicios: {
    label: "Todos los servicios",
    href: "/servicios",
    text: "Del diseño a la instalación, bajo un mismo techo.",
  },
} satisfies Record<string, ServicioLink>

export const rotulacionPage: ServicioPageData = {
  path: "/rotulacion",
  crumb: "Rotulación y publicidad",
  metaTitle: "Rotulación y publicidad | Roka Creativa — Vehículos, fachadas y vinilos en Tenerife Sur",
  metaDescription:
    "Rotulación de vehículos, flotas y helicópteros, rótulos de fachada, letras corpóreas, vinilos para escaparates, lonas y señalética en Adeje, Tenerife Sur. Diseño, impresión e instalación.",
  ogTitle: "Rotulación y publicidad en Tenerife Sur",
  serviceName: "Rotulación y publicidad exterior",
  serviceType: "Rotulación de vehículos, fachadas, escaparates y señalética",
  h1: "Rotulación de vehículos, fachadas y escaparates en Tenerife Sur",
  punchline: ["Que te vean.", "Que te recuerden."],
  intro:
    "Tu furgoneta, tu fachada y tu escaparate trabajan de valla publicitaria las 24 horas si van bien vestidos. Diseñamos, imprimimos e instalamos desde nuestro taller de Adeje: coches, flotas —y hasta helicópteros—, rótulos corpóreos, vinilos, lonas y señalética.",
  image: {
    src: "/catalogo/servicios/rotulacion.webp",
    alt: "Rotulación de vehículo y fachada con vinilo: ejemplo de publicidad exterior",
  },
  incluye: [
    "Vehículos y flotas",
    "Helicópteros",
    "Escaparates",
    "Fachadas",
    "Letras corpóreas",
    "Cajones luminosos",
    "Lonas y vallas",
    "Vinilo impreso y de corte",
    "Señalética",
    "Imantados",
  ],
  storyEyebrow: "Rotulación y publicidad en Tenerife Sur",
  story: [
    {
      title: "Rotulación de vehículos y flotas.",
      text: "Tu coche o tu furgoneta de empresa también es publicidad: se mueve contigo y lo ven cada día. Cada modelo tiene sus formas —puertas, molduras, tiradores, cristales— y condicionan dónde va cada elemento. Revisamos la superficie de cada lado y organizamos la información para que marca, servicio y contacto se entiendan de un vistazo. Puedes rotular solo laterales, trasera o capó, o vestirlo entero.",
    },
    {
      title: "Hasta un helicóptero.",
      text: "Para Helidream Helicopters rotulamos el Bell 206 Sky Experience con vinilo apto para aeronaves, medido y aplicado pieza a pieza sobre el fuselaje, y unificamos con la misma imagen sus coches y furgonetas. Si se mueve, se puede rotular.",
    },
    {
      title: "Escaparates y vinilo.",
      text: "El escaparate es lo primero que ve quien pasa por delante. Con vinilo puedes mostrar tu logo, el horario, una promoción o una decoración de temporada, sin tapar más cristal del necesario: el interior y tu producto también venden.",
    },
    {
      title: "Fachadas, letras corpóreas y luminosos.",
      text: "Rótulos de fachada, letras corpóreas con y sin iluminación, cajones luminosos y de composite. Lo diseñamos, lo fabricamos y lo instalamos, para que no tengas que coordinar a nadie más.",
    },
    {
      title: "Lonas para fachadas, vallas y eventos.",
      text: "Una lona impresa funciona en fachadas, vallas de obra, ferias y eventos al aire libre. Con ollados, dobladillo o bolsillo según dónde se cuelgue, y en gran formato cuando hace falta que se vea desde la carretera.",
    },
    {
      title: "Señalética que orienta.",
      text: "Señalética interior y exterior para hoteles, oficinas y espacios públicos: madera, metacrilato, PVC o composite, a juego con la imagen del lugar. La hemos hecho para resorts como Abama o H10 Hotels.",
    },
    {
      title: "La medida empieza por el lugar.",
      text: "Cuéntanos dónde se colocará la pieza, las dimensiones disponibles y si estará en interior o exterior. Con esos datos valoramos material, formato y acabado.",
    },
    {
      title: "Legible a la distancia correcta.",
      text: "Un cartel visto de cerca y una lona en una fachada no se diseñan igual, y un vehículo se lee en movimiento. Jerarquía clara —primero la marca, después qué haces y cómo contactar—, contraste y tamaño de letra pensados para la distancia real de lectura.",
    },
    {
      title: "Parte de una identidad completa.",
      text: "La furgoneta, el rótulo del local, los uniformes y el material impreso pueden compartir una misma línea visual. Así tu marca se reconoce en cualquier soporte.",
    },
  ],
  bloques: [
    {
      eyebrow: "Para presupuestar un vehículo",
      title: "Qué enviarnos",
      items: [
        "Marca, modelo y año del vehículo.",
        "Fotos de cada lado, de frente y con el vehículo completo en el encuadre.",
        "Las zonas que quieres rotular: laterales, trasera, capó, cristales…",
        `Tu logo en vectorial (${VECTORIAL}) y los textos: servicio, teléfono, web o redes.`,
        "Si es una flota, cuántos vehículos son y si llevarán el mismo diseño.",
      ],
    },
    {
      eyebrow: "Para un escaparate o una fachada",
      title: "Cómo tomar las medidas",
      items: [
        "Ancho y alto de cada cristal o paño, en centímetros. Si hay varios, mídelos por separado.",
        "Una foto de frente del escaparate o la fachada completa y otra del entorno.",
        "Si irá por dentro o por fuera y cuánto tiempo estará colocado: una promoción de unas semanas no necesita lo mismo que un logo permanente.",
        "Si quieres iluminación, dónde hay toma de corriente.",
      ],
    },
  ],
  comparativa: {
    eyebrow: "Dos opciones para tu vehículo",
    title: "Vinilo rotulado o imantado impreso",
    intro:
      "El imantado es una lámina magnética con vinilo impreso a todo color que se pone y se quita. Solo funciona sobre chapa metálica: consúltanos antes su uso en tu vehículo.",
    headers: ["Opción", "Encaja con", "Ten en cuenta"],
    rows: [
      [
        "Vinilo rotulado",
        "Imagen fija de la empresa en coches, furgonetas, flotas y aeronaves",
        "Se diseña y se presupuesta para cada modelo y zona",
      ],
      [
        "Imantado impreso",
        "Mensajes que quieres poner y quitar, o vehículos de uso mixto",
        "Solo sobre superficies metálicas compatibles; mejor retirarlo para lavar",
      ],
    ],
  },
  trabajos: {
    categorias: ["rotulacion-vehiculos", "rotulos-fachada", "vinilos", "lonas-vallas", "carteleria"],
    limit: 8,
    title: "Salido de nuestro taller.",
    intro:
      "Helicópteros, flotas, fachadas, murales y señalética que hemos diseñado, producido e instalado en Tenerife.",
  },
  proceso: [
    {
      title: "Nos cuentas",
      text: "Por WhatsApp o correo: fotos, medidas, modelo del vehículo y qué quieres comunicar.",
    },
    {
      title: "Propuesta",
      text: "Diseñamos sobre tus fotos para que veas cómo queda, y te pasamos presupuesto y plazo.",
    },
    {
      title: "Producción",
      text: "Con tu visto bueno imprimimos y cortamos en nuestro taller de Adeje.",
    },
    {
      title: "Instalación",
      text: "Colocamos en el taller o en tu local, y te dejamos los consejos de cuidado.",
    },
  ],
  faqs: [
    {
      q: "¿Qué medidas tengo que enviar?",
      a: "Ancho y alto de la superficie en centímetros y, si puedes, una foto de frente del lugar. Si hay varios cristales o paños, mídelos por separado.",
    },
    {
      q: "¿Qué necesitáis para rotular un vehículo?",
      a: "La marca y el modelo, las zonas que quieres rotular (laterales, trasera, capó…) y fotos de cada lado. Si ya tienes logo, envíalo en vectorial y lo adaptamos a las formas del vehículo.",
    },
    {
      q: "¿Puedo rotular solo una parte de la furgoneta?",
      a: "Sí. Elige las zonas según lo que quieras comunicar y tu presupuesto. Te proponemos la distribución para que cada lado se entienda por sí solo.",
    },
    {
      q: "¿Qué diferencia hay entre rotular con vinilo y un imantado?",
      a: "El vinilo se aplica sobre el vehículo y se diseña a medida de sus formas. El imantado es una lámina magnética con vinilo impreso que se sujeta a superficies metálicas y se puede quitar cuando quieras.",
    },
    {
      q: "¿Puedo cambiar el vinilo del escaparate en cada campaña?",
      a: "Sí: promociones, rebajas o decoración de temporada. Cuéntanos cuánto tiempo estará colocado cada vinilo para elegir el material adecuado.",
    },
    {
      q: "¿Instaláis vosotros?",
      a: "Sí. Rotulamos vehículos en nuestro taller de Adeje e instalamos rótulos, vinilos, lonas y señalética en tu local en el sur de Tenerife. Para otras zonas de la isla, consúltanos.",
    },
    {
      q: "¿Cuánto tarda?",
      a: "Depende del trabajo, de las zonas y de la aprobación del diseño. Te confirmamos el plazo en el presupuesto, antes de producir.",
    },
    {
      q: "¿Puedo encargar solo el diseño o solo la impresión?",
      a: "Sí. Cuéntanos qué parte tienes resuelta; revisamos tus archivos antes de valorar el trabajo.",
    },
  ],
  related: [related.soportes, related.vinilo, related.imprenta, related.diseno, related.servicios],
  cta: {
    title: "¿Ponemos tu marca en marcha?",
    text: "Mándanos fotos, medidas o el modelo del vehículo y lo que quieres comunicar. Te preparamos una propuesta sin compromiso.",
    whatsapp:
      "Hola Roka Creativa, quiero presupuesto de rotulación.\nQué quiero rotular (vehículo, escaparate, fachada…):\nMedidas o modelo:\nTengo logo/diseño: sí / no\nTe envío fotos.",
    mailSubject: "Presupuesto de rotulación",
  },
}

export const disenoPage: ServicioPageData = {
  path: "/diseno-grafico",
  crumb: "Diseño gráfico e identidad",
  metaTitle: "Diseño gráfico e identidad | Roka Creativa — Branding en Tenerife Sur",
  metaDescription:
    "Logotipos, identidad visual, papelería y artes finales listos para imprimir, rotular o publicar. Estudio de diseño gráfico en Adeje, Tenerife Sur.",
  ogTitle: "Diseño gráfico e identidad visual en Tenerife Sur",
  serviceName: "Diseño gráfico e identidad visual",
  serviceType: "Diseño gráfico, branding e identidad corporativa",
  h1: "Diseño gráfico e identidad visual en Tenerife Sur",
  punchline: ["Una idea clara.", "Una marca propia."],
  intro:
    "Tu marca es lo primero que la gente ve y lo último que olvida. Damos forma a tu identidad visual y la preparamos para que funcione en todas partes: de la tarjeta a la furgoneta, de la carta del restaurante a la fachada.",
  image: {
    src: "/catalogo/servicios/diseno-grafico.webp",
    alt: "Identidad visual aplicada a papelería, logotipo y piezas impresas",
  },
  incluye: [
    "Logotipos",
    "Rediseño de marca",
    "Identidad visual",
    "Manual de marca",
    "Papelería corporativa",
    "Cartas y menús",
    "Gráfica para redes",
    "Artes finales para imprimir",
  ],
  storyEyebrow: "Diseño gráfico e identidad visual en Tenerife Sur",
  story: [
    {
      title: "Del concepto al soporte.",
      text: "El punto de partida es entender qué representa tu marca, a quién le hablas y dónde se verá. Diseñamos pensando en la aplicación final —el papel, el vinilo, la lona, la pantalla—, no solo en cómo queda en un monitor.",
    },
    {
      title: "Una identidad completa.",
      text: "Logotipo, colores, tipografías y normas de uso reunidos en un manual de marca sencillo, para que todo lo tuyo se reconozca al primer golpe de vista y cualquiera pueda aplicarlo bien.",
    },
    {
      title: "Diseño que se produce aquí mismo.",
      text: "Diseñamos y producimos bajo el mismo techo: imprenta, rotulación, textil y web. Sabemos cómo se comporta cada color en cada material porque lo vemos salir del taller cada día.",
    },
    {
      title: "Archivos preparados para producir.",
      text: `Revisamos resolución, proporciones, sangrados y colores. Si ya tienes logo, envíalo en ${VECTORIAL} para conservar la mejor definición; si solo tienes una imagen, lo redibujamos en vectorial.`,
    },
    {
      title: "Revisar antes de imprimir.",
      text: "Concretamos la propuesta, los tamaños y las ubicaciones antes de pasar a producción. Nada se imprime sin tu visto bueno.",
    },
  ],
  bloques: [
    {
      eyebrow: "Para empezar",
      title: "Qué contarnos",
      items: [
        "A qué se dedica tu negocio y a quién quieres llegar.",
        "Si ya tienes logo o colores que quieras conservar.",
        "Marcas o estilos que te gustan (y los que no).",
        "Dónde se va a usar: local, vehículo, papelería, redes, web…",
        "Para cuándo lo necesitas.",
      ],
    },
  ],
  trabajos: {
    categorias: ["branding", "imprenta"],
    limit: 8,
    title: "Salido de nuestro estudio.",
    intro:
      "Identidades, cartas, tarjetas y piezas gráficas para negocios de Tenerife, diseñadas y producidas por nosotros.",
  },
  proceso: [
    {
      title: "Briefing",
      text: "Hablamos de tu negocio, tu público y dónde se verá la marca.",
    },
    {
      title: "Propuesta",
      text: "Te presentamos una o varias líneas creativas con su aplicación real.",
    },
    {
      title: "Ajustes",
      text: "Afinamos juntos hasta que la marca sea tuya de verdad.",
    },
    {
      title: "Entrega",
      text: "Archivos finales en todos los formatos y, si quieres, producción en nuestro taller.",
    },
  ],
  faqs: [
    {
      q: "¿En qué formato envío mi logo?",
      a: `Preferimos ${VECTORIAL}. Si solo tienes una imagen, envíanos la de mayor resolución y valoramos si hay que redibujarla.`,
    },
    {
      q: "¿El diseño está incluido en la impresión o la rotulación?",
      a: "No debe darse por incluido. Su coste depende de si el archivo está listo para producir o requiere creación y adaptación; te lo indicamos en el presupuesto.",
    },
    {
      q: "¿Qué recibo al terminar?",
      a: "El logotipo y sus versiones en vectorial y en imagen (PDF, SVG, PNG…), la paleta de colores, las tipografías y, si lo incluye el encargo, el manual de marca.",
    },
    {
      q: "¿Podéis renovar un logo que ya tengo?",
      a: "Sí. A veces basta con redibujarlo y ordenar sus versiones; otras conviene un rediseño. Lo vemos contigo antes de empezar.",
    },
  ],
  related: [related.imprenta, related.rotulacion, related.soportes, related.vinilo, related.servicios],
  cta: {
    title: "¿Le damos forma a tu marca?",
    text: "Cuéntanos tu proyecto, lo que ya tienes y dónde quieres verlo. Te respondemos con una propuesta a medida.",
    whatsapp:
      "Hola Roka Creativa, quiero presupuesto de diseño gráfico.\nMi negocio:\nQué necesito (logo, identidad, papelería…):\nYa tengo logo: sí / no",
    mailSubject: "Presupuesto de diseño gráfico",
  },
}
