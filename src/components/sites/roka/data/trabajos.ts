// Portfolio de Roka Creativa. Cada trabajo aparece en /trabajos (agrupado por
// categoría), en los modales de servicios de la home y en /servicios.
// `featured: true` lo prioriza en las selecciones automáticas.

export const CATEGORIAS = [
  "rotulacion-vehiculos",
  "rotulos-fachada",
  "vinilos",
  "lonas-vallas",
  "carteleria",
  "imprenta",
  "branding",
  "soportes-displays",
  "merchandising",
  "textil",
  "web-apps",
  "3d-vr",
] as const

export type Categoria = (typeof CATEGORIAS)[number]

export const CATEGORIA_LABEL: Record<Categoria, string> = {
  "rotulacion-vehiculos": "Rotulación de vehículos",
  "rotulos-fachada": "Rótulos y fachadas",
  vinilos: "Vinilos y murales",
  "lonas-vallas": "Lonas y vallas",
  carteleria: "Cartelería y señalética",
  imprenta: "Imprenta",
  branding: "Diseño y branding",
  "soportes-displays": "Soportes y displays",
  merchandising: "Merchandising",
  textil: "Textil y uniformes",
  "web-apps": "Web y apps",
  "3d-vr": "3D y realidad virtual",
}

export type Trabajo = {
  image: string
  alt: string
  title: string
  categoria: Categoria
  cliente?: string
  featured?: boolean
  descripcion?: string
}

export const trabajos: Trabajo[] = [
  {
    "image": "/trabajos/rotulacion-helicoptero-helidream.jpg",
    "alt": "Helicóptero rotulado con vinilo para Helidream Sky Experience",
    "title": "Rotulación de helicóptero",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "featured": true,
    "descripcion": "Rotulación integral de un helicóptero turístico: diseño, impresión y aplicación de vinilo apto para aeronaves, con la imagen Sky Experience visible desde cualquier punto de la isla."
  },
  {
    "image": "/trabajos/rotulacion-minibus-leon-tours.jpg",
    "alt": "Minibús Mercedes Sprinter rotulado en vinilo para León Tours",
    "title": "Rotulación de minibús turístico",
    "categoria": "rotulacion-vehiculos",
    "cliente": "León Tours",
    "featured": true,
    "descripcion": "Diseño y rotulación del minibús de León Tours: vinilo impreso y de corte sobre una Mercedes Sprinter para que la flota anuncie sus excursiones allá donde aparque."
  },
  {
    "image": "/clientes/leon-tours/minibus-detalle.jpg",
    "alt": "Detalle del lateral del minibús de León Tours con las franjas rojas y amarillas y el logotipo en vinilo",
    "title": "Detalle de rotulación lateral",
    "categoria": "rotulacion-vehiculos",
    "cliente": "León Tours",
    "descripcion": "El lateral de cerca: franjas en rojo y amarillo en vinilo de corte, con el logotipo integrado siguiendo las líneas de la carrocería y sin una burbuja."
  },
  {
    "image": "/clientes/leon-tours/minibus-post.jpg",
    "alt": "Composición gráfica del minibús Mercedes Sprinter de León Tours rotulado con el texto rotulación en vinilo para vehículos",
    "title": "Rotulación en vinilo para vehículos",
    "categoria": "rotulacion-vehiculos",
    "cliente": "León Tours",
    "descripcion": "Rotulación completa de la Sprinter de León Tours: diseño de la gráfica, impresión y aplicación de vinilo de fundición apto para curvas y años de sol."
  },
  {
    "image": "/trabajos/rotulacion-furgoneta-ayuntamiento-adeje.jpg",
    "alt": "Furgoneta de Servicios Centrales del Ayuntamiento de Adeje rotulada en vinilo",
    "title": "Flota de servicios municipales",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Ayuntamiento de Adeje",
    "featured": true,
    "descripcion": "Rotulación de la flota de Servicios Centrales del Ayuntamiento de Adeje: vinilo de corte con la identidad municipal, aplicado para aguantar el trabajo diario en la calle."
  },
  {
    "image": "/trabajos/rotulacion-coche-helidream.jpg",
    "alt": "Volkswagen Golf rotulado para Helidream Sky Experience",
    "title": "Rotulación de coche corporativo",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "descripcion": "Volkswagen Golf corporativo de Helidream rotulado con logo y franja Sky Experience: publicidad rodante a juego con el resto de la flota."
  },
  {
    "image": "/clientes/helidream/vinilo-furgoneta-lateral.jpg",
    "alt": "Furgoneta rotulada con vinilo de Helidream",
    "title": "Rotulación de furgoneta de flota",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "descripcion": "Lateral de furgoneta de Helidream con vinilo de corte y franjas corporativas: la imagen de la compañía, unificada en cada vehículo."
  },
  {
    "image": "/clientes/helidream/helicoptero-sky-experience-lateral.jpg",
    "alt": "Helicóptero Bell 206 con rotulación Sky Experience en granate y dorado",
    "title": "Vinilo integral de helicóptero",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "descripcion": "Vinilo integral del Bell 206 de Helidream en granate y dorado: medición, diseño y aplicación pieza a pieza sobre el fuselaje."
  },
  {
    "image": "/clientes/helidream/flota-rotulada-furgoneta-y-helicoptero.jpg",
    "alt": "Furgoneta y helicóptero rotulados con imagen unificada en el hangar",
    "title": "Imagen unificada de flota",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "descripcion": "Furgoneta y helicóptero con la misma imagen en el hangar de Adeje: el resultado de unificar toda la flota de Helidream bajo una sola identidad."
  },
  {
    "image": "/clientes/helidream/rotulacion-trasera-furgoneta.jpg",
    "alt": "Trasera de furgoneta rotulada con logo, teléfono y web",
    "title": "Rotulación trasera de furgoneta",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "descripcion": "Trasera de furgoneta con logo, teléfono y web de Helidream: el último impacto publicitario que ve quien conduce detrás."
  },
  {
    "image": "/clientes/helidream/rotulacion-capo-coche.jpg",
    "alt": "Capó de coche corporativo con vinilo del logo y franja Sky Experience",
    "title": "Vinilo de capó corporativo",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "descripcion": "Vinilo de capó del coche corporativo de Helidream: logo y franja Sky Experience adaptados a las curvas de la carrocería."
  },
  {
    "image": "/clientes/helidream/detalle-morro-helicoptero.jpg",
    "alt": "Detalle del morro del helicóptero con vinilo Sky Experience",
    "title": "Detalle de vinilo aeronáutico",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "descripcion": "Detalle del morro del helicóptero de Helidream: vinilo aeronáutico ajustado al milímetro sobre superficies curvas."
  },
  {
    "image": "/clientes/helidream/rotulacion-lateral-coche.jpg",
    "alt": "Lateral de coche corporativo rotulado con logo y banda Sky Experience",
    "title": "Rotulación lateral de coche",
    "categoria": "rotulacion-vehiculos",
    "cliente": "Helidream Helicopters",
    "descripcion": "Lateral del coche corporativo de Helidream con logo y banda Sky Experience: rotulación fina para un acabado de fábrica."
  },
  {
    "image": "/clientes/helidream/rotulo-fachada-hangar.jpg",
    "alt": "Rótulo corpóreo retroiluminado en la fachada del hangar de Helidream",
    "title": "Rótulo corpóreo de fachada",
    "categoria": "rotulos-fachada",
    "cliente": "Helidream Helicopters",
    "descripcion": "Rótulo corpóreo retroiluminado para la fachada del hangar de Helidream: letras con volumen e iluminación para ser visibles día y noche."
  },
  {
    "image": "/clientes/helidream/rotulo-corporeo-interior.jpg",
    "alt": "Rótulo corpóreo interior con letras recortadas y logo en metacrilato",
    "title": "Rótulo corpóreo interior",
    "categoria": "rotulos-fachada",
    "cliente": "Helidream Helicopters",
    "descripcion": "Rótulo interior de Helidream con letras recortadas y logo en metacrilato: recepción con imagen de marca desde el primer paso."
  },
  {
    "image": "/clientes/super-llave/fachada-despues.jpg",
    "alt": "Fachada comercial renovada de la cerrajería Super Llave en negro con rótulo retroiluminado e iconos de servicios en el escaparate",
    "title": "Fachada comercial integral",
    "categoria": "rotulos-fachada",
    "cliente": "Super Llave",
    "featured": true,
    "descripcion": "Renovación completa de la fachada de la cerrajería Super Llave: revestimiento en composite negro, rótulo con letras en naranja y blanco, e iconografía de servicios en vinilo sobre el escaparate. Diseño e instalación."
  },
  {
    "image": "/clientes/super-llave/fachada-antes.jpg",
    "alt": "Fachada de la cerrajería Super Llave antes de la reforma, con vinilos antiguos y carteles saturados",
    "title": "La fachada antes de la reforma",
    "categoria": "rotulos-fachada",
    "cliente": "Super Llave",
    "descripcion": "El punto de partida: escaparate saturado de vinilos y carteles, sin jerarquía ni imagen de marca. De aquí salió la fachada nueva."
  },
  {
    "image": "/clientes/super-llave/fachada-post.jpg",
    "alt": "Composición gráfica de la fachada comercial de Super Llave con el texto fachadas comerciales diseño e instalación",
    "title": "Fachadas comerciales: diseño e instalación",
    "categoria": "rotulos-fachada",
    "cliente": "Super Llave",
    "descripcion": "Del diseño a la instalación con un solo proveedor: rótulo, revestimiento y vinilos de escaparate coordinados para que el local se lea de un vistazo desde la calle."
  },
  {
    "image": "/clientes/blue-oasis/letras-corporeas-fachada.jpg",
    "alt": "Letras corpóreas azules del rótulo Blue Oasis instaladas sobre una fachada de estuco claro",
    "title": "Letras corpóreas para fachada",
    "categoria": "rotulos-fachada",
    "cliente": "Blue Oasis",
    "featured": true,
    "descripcion": "Rótulo de letras corpóreas para Blue Oasis: logotipo y tipografía recortados con volumen, lacados en azul e instalados con separadores sobre la fachada para que el relieve proyecte sombra."
  },
  {
    "image": "/clientes/blue-oasis/letras-corporeas-post.jpg",
    "alt": "Composición gráfica del rótulo de letras corpóreas de Blue Oasis",
    "title": "Rótulo corpóreo Blue Oasis",
    "categoria": "rotulos-fachada",
    "cliente": "Blue Oasis",
    "descripcion": "Del archivo vectorial a la pared: fabricación de las letras y el isotipo con volumen, y montaje nivelado sobre plantilla."
  },
  {
    "image": "/trabajos/mural-nespresso-coffee-break.jpg",
    "alt": "Mural de vinilo impreso del córner Coffee Break Nespresso a bordo de un ferry de Naviera Armas",
    "title": "Mural de vinilo impreso a bordo",
    "categoria": "vinilos",
    "cliente": "Naviera Armas",
    "featured": true,
    "descripcion": "Mural de vinilo impreso a medida para el córner Coffee Break Nespresso a bordo de un ferry de Naviera Armas: medición, impresión en gran formato e instalación sin juntas visibles."
  },
  {
    "image": "/clientes/naviera-armas/mural-nespresso-panoramica.jpg",
    "alt": "Vista completa del córner Coffee Break Nespresso con la máquina y el mural de vinilo en PVC en un ferry de Naviera Armas",
    "title": "Córner de cafetería a bordo",
    "categoria": "vinilos",
    "cliente": "Naviera Armas",
    "descripcion": "El córner completo: vinilo impreso e instalado sobre PVC, integrado con la máquina Nespresso y la iluminación de la sala del barco."
  },
  {
    "image": "/clientes/naviera-armas/mural-nespresso-instalacion.jpg",
    "alt": "Instalador de Roka Creativa aplicando el vinilo del mural Coffee Break Nespresso en un ferry de Naviera Armas",
    "title": "Instalación del vinilo a bordo",
    "categoria": "vinilos",
    "cliente": "Naviera Armas",
    "descripcion": "Instalación del vinilo a bordo, con el barco en servicio: aplicación a mano, sin burbujas y a tiempo para la siguiente travesía."
  },
  {
    "image": "/clientes/goma/vinilos-interior-goma.jpg",
    "alt": "Vinilos decorativos de pared y suelo en negro y magenta con el patrón del logo GoMA en el interior de la galería",
    "title": "Vinilos de interior para galería",
    "categoria": "vinilos",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Decoración del interior de la galería GoMA con vinilos de pared y suelo en negro y magenta: el patrón del logo convertido en parte del espacio."
  },
  {
    "image": "/clientes/goma/vinilo-pared-amarte-madrid.jpg",
    "alt": "Sala de la exposición AmartE Madrid con vinilo de pared institucional y roll-up de GoMA",
    "title": "Gráfica de sala para exposición",
    "categoria": "vinilos",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Gráfica de sala para la exposición AmartE Madrid: vinilo de pared institucional, roll-up y material impreso coordinados para el evento."
  },
  {
    "image": "/clientes/helidream/lona-gran-formato.jpg",
    "alt": "Lona de gran formato en fachada para Helidream Helicopters",
    "title": "Lona publicitaria de gran formato",
    "categoria": "lonas-vallas",
    "cliente": "Helidream Helicopters",
    "descripcion": "Lona publicitaria de gran formato para Helidream: impresión, refuerzos y montaje en fachada para dominar la vista de la zona."
  },
  {
    "image": "/clientes/helidream/valla-sky-experience.jpg",
    "alt": "Valla publicitaria Feel the Sky Experience",
    "title": "Valla de campaña exterior",
    "categoria": "lonas-vallas",
    "cliente": "Helidream Helicopters",
    "descripcion": "Valla «Feel the Sky Experience» para la campaña exterior de Helidream: gran formato pensado para leerse a toda velocidad."
  },
  {
    "image": "/trabajos/lona-gimnasio-full-fitness.jpg",
    "alt": "Lona de gran formato con mensaje motivacional en el gimnasio Full Fitness",
    "title": "Lona interior motivacional",
    "categoria": "lonas-vallas",
    "cliente": "Full Fitness",
    "descripcion": "Lona interior motivacional para el gimnasio Full Fitness: mensaje a gran tamaño para presidir la sala de entrenamiento."
  },
  {
    "image": "/clientes/jocar/lona-instalada.jpg",
    "alt": "Lona publicitaria con ojales de Jocar Rent a Car instalada en la fachada de sus oficinas, con logo y servicios de alquiler, venta y renting",
    "title": "Lona con ojales para rent a car",
    "categoria": "lonas-vallas",
    "cliente": "Jocar Rent a Car",
    "featured": true,
    "descripcion": "Lona con ojales para Jocar Rent a Car: diseño, impresión en gran formato e instalación en fachada, con el logo y los tres servicios (alquiler, venta y renting) legibles desde la carretera."
  },
  {
    "image": "/clientes/jocar/lona-instalacion.jpg",
    "alt": "Instalador de Roka Creativa en escalera fijando la lona de Jocar Rent a Car en la fachada",
    "title": "Instalación de lona en fachada",
    "categoria": "lonas-vallas",
    "cliente": "Jocar Rent a Car",
    "descripcion": "Montaje en altura con andamio y escalera: la lona tensada y fijada por los ojales para que no se mueva con el viento del sur."
  },
  {
    "image": "/clientes/jocar/lona-post.jpg",
    "alt": "Composición gráfica de la lona con ojales de Jocar con el texto diseño, impresión e instalación",
    "title": "Lona con ojales: diseño, impresión e instalación",
    "categoria": "lonas-vallas",
    "cliente": "Jocar Rent a Car",
    "descripcion": "El servicio completo en una pieza: del diseño de la gráfica a la lona impresa con ojales y colgada en su sitio."
  },
  {
    "image": "/trabajos/senaletica-resort-abama.jpg",
    "alt": "Señalética direccional exterior sobre postes de madera en el resort Abama",
    "title": "Señalética de resort",
    "categoria": "carteleria",
    "cliente": "Abama Resort",
    "featured": true,
    "descripcion": "Señalética direccional exterior para el resort Abama: postes de madera y cartelas resistentes al sol y al salitre, integradas en el paisaje."
  },
  {
    "image": "/clientes/abama/senaletica-madera-jardin.jpg",
    "alt": "Poste de señalética en madera con flechas hacia Spa, Golf y Gym entre la vegetación del resort Abama",
    "title": "Señalética en madera instalada",
    "categoria": "carteleria",
    "cliente": "Abama Resort",
    "descripcion": "Poste direccional en madera con cartelas hacia Spa, Golf y Gym, instalado entre los jardines del resort: rotulación en vinilo de corte sobre madera tratada para exterior."
  },
  {
    "image": "/clientes/abama/senaletica-madera-post.jpg",
    "alt": "Composición gráfica de la señalética en madera diseñada para el resort Abama",
    "title": "Señalética en madera, diseño",
    "categoria": "carteleria",
    "cliente": "Abama Resort",
    "descripcion": "El diseño de la señalética de Abama: iconografía propia, tipografía legible a distancia y madera que envejece bien bajo el sol de Guía de Isora."
  },
  {
    "image": "/clientes/h10/senaletica-piscina-mar.jpg",
    "alt": "Cartel de señalética de piscina solo para adultos del hotel H10 Atlantic Sunset con el mar de fondo",
    "title": "Señalética de piscina para hotel",
    "categoria": "carteleria",
    "cliente": "H10 Hotels",
    "descripcion": "Señalética exterior para el H10 Atlantic Sunset: panel fenólico con vinilo bilingüe y estructura metálica, hecho para aguantar sol, salitre y cloro a pie de piscina."
  },
  {
    "image": "/clientes/h10/senaletica-piscina-jardin.jpg",
    "alt": "Cartel de piscina recomendada solo para adultos del H10 Atlantic Sunset entre la vegetación junto a las sombrillas",
    "title": "Señalética integrada en jardines",
    "categoria": "carteleria",
    "cliente": "H10 Hotels",
    "descripcion": "La misma señalética instalada entre los jardines de la zona de piscina: discreta, legible y a juego con la imagen del hotel."
  },
  {
    "image": "/clientes/h10/senaletica-piscina-post.jpg",
    "alt": "Composición gráfica de la señalética en fenólico y vinilo diseñada para el hotel H10 Atlantic Sunset",
    "title": "Señalética fenólico + vinilo",
    "categoria": "carteleria",
    "cliente": "H10 Hotels",
    "descripcion": "El detalle técnico: soporte fenólico (no se pudre ni se deforma) con vinilo impreso y la identidad de H10 aplicada al milímetro."
  },
  {
    "image": "/trabajos/carteles-pvc-estilo-pizarra.jpg",
    "alt": "Carteles rígidos de PVC con diseño estilo pizarra para hostelería",
    "title": "Carteles rígidos PVC",
    "categoria": "carteleria",
    "descripcion": "Carteles rígidos de PVC con estética de pizarra para hostelería: el encanto de la tiza sin que se borre con la lluvia."
  },
  {
    "image": "/clientes/helidream/totems-qr-multiidioma.jpg",
    "alt": "Tótems expositores con código QR en varios idiomas",
    "title": "Tótems con QR multiidioma",
    "categoria": "carteleria",
    "cliente": "Helidream Helicopters",
    "descripcion": "Tótems expositores con código QR en varios idiomas para Helidream: información al alcance de cada turista en el punto de venta."
  },
  {
    "image": "/clientes/goma/cartel-green-blue-connection.jpg",
    "alt": "Cartel del evento Green Blue Connection en la Galería de Arte Goma",
    "title": "Cartel de exposición",
    "categoria": "carteleria",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Cartel para el evento Green Blue Connection de GoMA: diseño y producción de la gráfica que anunció la exposición."
  },
  {
    "image": "/trabajos/triptico-cocteles-black-sand.jpg",
    "alt": "Menú tríptico laminado de cócteles estilo pizarra para Black Sand",
    "title": "Tríptico de cócteles",
    "categoria": "imprenta",
    "cliente": "Black Sand",
    "descripcion": "Menú tríptico de cócteles para Black Sand: diseño estilo pizarra, impresión y laminado antihuellas para uso intensivo en barra."
  },
  {
    "image": "/trabajos/tarjetas-marmoles-el-diamante.jpg",
    "alt": "Tarjetas de visita a doble cara para Mármoles El Diamante",
    "title": "Tarjetas de visita",
    "categoria": "imprenta",
    "cliente": "Mármoles El Diamante",
    "featured": true,
    "descripcion": "Tarjetas de visita a doble cara para Mármoles El Diamante: diseño sobrio y acabado que transmite el oficio."
  },
  {
    "image": "/trabajos/porta-menu-reserva-uvi.jpg",
    "alt": "Porta menú negro con ilustración de pez con pajarita para el restaurante del Royal Hideaway Corales Resort",
    "title": "Porta menú con reserva UVI",
    "categoria": "imprenta",
    "cliente": "Royal Hideaway Corales Resort",
    "descripcion": "Porta menú para el restaurante del Royal Hideaway Corales Resort: tapa negra con ilustración propia de pez con pajarita y olas en barniz UVI selectivo — una pieza que ya pone el tono antes de abrir la carta."
  },
  {
    "image": "/clientes/royal-hideaway/porta-menu-post.jpg",
    "alt": "Porta menú negro con reserva UVI de pie, con ilustración de pez con pajarita y olas en azul, para el Royal Hideaway Corales Resort",
    "title": "Porta menú, tapa completa",
    "categoria": "imprenta",
    "cliente": "Royal Hideaway Corales Resort",
    "descripcion": "La tapa completa del porta menú: cartoné rígido forrado en negro mate, ilustración del pez con pajarita y oleaje en la base con reserva de barniz UVI."
  },
  {
    "image": "/clientes/royal-hideaway/porta-menu-detalle.jpg",
    "alt": "Detalle en primer plano del barniz UVI selectivo con olas azules sobre la tapa negra mate del porta menú",
    "title": "Detalle del barniz UVI selectivo",
    "categoria": "imprenta",
    "cliente": "Royal Hideaway Corales Resort",
    "descripcion": "El acabado de cerca: barniz UVI selectivo brillante sobre negro mate, que hace que las olas se noten al tacto y cambien con la luz."
  },
  {
    "image": "/trabajos/menu-the-beach-club.jpg",
    "alt": "Menú impreso para el restaurante The Beach Club",
    "title": "Menú de hostelería",
    "categoria": "imprenta",
    "cliente": "The Beach Club",
    "descripcion": "Menú impreso para The Beach Club: diseño, maquetación y producción listos para la mesa."
  },
  {
    "image": "/trabajos/carta-bebidas-drop-inn.jpg",
    "alt": "Carta de bebidas para el bar Drop Inn Chill and Drink",
    "title": "Carta de bebidas",
    "categoria": "imprenta",
    "cliente": "Drop Inn",
    "descripcion": "Carta de bebidas para el bar Drop Inn: gráfica llamativa e impresión resistente al trote de la barra."
  },
  {
    "image": "/trabajos/flyer-cupon-dental-elite.jpg",
    "alt": "Flyer publicitario con cupón recortable para clínica dental",
    "title": "Flyer con cupón",
    "categoria": "imprenta",
    "cliente": "Dental Elite",
    "descripcion": "Flyer con cupón recortable para Dental Elite: diseño pensado para convertir el papel en visitas a la clínica."
  },
  {
    "image": "/trabajos/cartel-dental-elite-italiano.jpg",
    "alt": "Cartel publicitario en italiano para centro implantológico",
    "title": "Cartel multiidioma",
    "categoria": "imprenta",
    "cliente": "Dental Elite",
    "descripcion": "Cartel publicitario en italiano para Dental Elite: adaptación multiidioma de la campaña para el público internacional del sur."
  },
  {
    "image": "/trabajos/flyers-moonlight-party.jpg",
    "alt": "Flyers para la fiesta Moonlight Party de un hotel",
    "title": "Flyers de evento",
    "categoria": "imprenta",
    "cliente": "H10 Hotels",
    "descripcion": "Flyers para la Moonlight Party de H10 Hotels: gráfica de evento con la energía de la noche."
  },
  {
    "image": "/trabajos/flyers-fiesta-super-opening.jpg",
    "alt": "Flyers para fiesta de inauguración Super Opening",
    "title": "Flyers de inauguración",
    "categoria": "imprenta",
    "descripcion": "Flyers para la fiesta de inauguración Super Opening: diseño e impresión exprés para llenar el estreno."
  },
  {
    "image": "/trabajos/tarjetas-visita-fotografa.jpg",
    "alt": "Tarjetas de visita para estudio de fotografía infantil",
    "title": "Tarjetas para fotógrafa",
    "categoria": "imprenta",
    "cliente": "Bego Phography",
    "descripcion": "Tarjetas de visita para el estudio de fotografía infantil de Bego: dulzura y profesionalidad en formato bolsillo."
  },
  {
    "image": "/trabajos/impresion-lienzo-autobus.jpg",
    "alt": "Lienzo decorativo impreso con fotografía de autobús vintage",
    "title": "Impresión en lienzo",
    "categoria": "imprenta",
    "descripcion": "Impresión sobre lienzo de una fotografía de autobús vintage: decoración a medida con acabado de galería."
  },
  {
    "image": "/clientes/goma/carta-menu-goma.jpg",
    "alt": "Carta menú de la cafetería de la Galería de Arte Goma con diseño en negro y rojo",
    "title": "Carta menú de cafetería",
    "categoria": "imprenta",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Carta menú para la cafetería de la galería GoMA: diseño en negro y rojo a juego con la identidad del espacio."
  },
  {
    "image": "/clientes/goma/invitacion-vip-amarte-madrid.jpg",
    "alt": "Invitación VIP en negro y dorado para la inauguración de AmartE Madrid de la Galería de Arte Goma",
    "title": "Invitación VIP de evento",
    "categoria": "imprenta",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Invitación VIP en negro y dorado para la inauguración de AmartE Madrid: ticket con QR para el control de acceso al evento."
  },
  {
    "image": "/clientes/goma/invitacion-inauguracion-galeria.jpg",
    "alt": "Invitación impresa para la inauguración de la Galería de Arte Goma en Adeje con diseño rojo y azul",
    "title": "Invitación de inauguración",
    "categoria": "imprenta",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Invitación impresa para la inauguración de la galería GoMA en Adeje: una declaración de intenciones desde el buzón."
  },
  {
    "image": "/clientes/goma/programa-amarte-madrid-2025.jpg",
    "alt": "Programa impreso del evento AmartE Madrid 2025 de la Galería Goma con el calendario de masterclasses de artistas",
    "title": "Programa de evento cultural",
    "categoria": "imprenta",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Programa del evento AmartE Madrid 2025: calendario de masterclasses maquetado e impreso para el público del evento."
  },
  {
    "image": "/trabajos/carta-restaurante-exencia.jpg",
    "alt": "Carta de restaurante en polipiel negra con logo dorado del restaurante Exencia en La Caleta",
    "title": "Carta de restaurante",
    "categoria": "imprenta",
    "cliente": "Exencia La Caleta",
    "descripcion": "Carta en polipiel negra con el logo dorado del restaurante Exencia (La Caleta): la identidad del local, también en la mesa."
  },
  {
    "image": "/trabajos/tarjetas-amparo-modino.jpg",
    "alt": "Tarjeta de visita de la artista Amparo Modino con retrato ilustrado en blanco y negro sobre fondo negro",
    "title": "Tarjetas para artista",
    "categoria": "imprenta",
    "cliente": "Amparo Modino",
    "descripcion": "Tarjetas de visita para la artista Amparo Modino: su propia obra convertida en tarjeta de presentación."
  },
  {
    "image": "/trabajos/flyer-greentenerife-properties.jpg",
    "alt": "Flyer de la inmobiliaria GreenTenerife Properties en verde y blanco con villa de lujo al atardecer",
    "title": "Flyer inmobiliario",
    "categoria": "imprenta",
    "cliente": "GreenTenerife Properties",
    "descripcion": "Flyer para la inmobiliaria GreenTenerife Properties: diseño en verde corporativo con QR directo al contacto."
  },
  {
    "image": "/clientes/goma/postal-arte-canario.jpg",
    "alt": "Postal coleccionable de arte canario con anverso y reverso diseñados",
    "title": "Postales de arte coleccionables",
    "categoria": "imprenta",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Postales coleccionables «100% Arte Canario» para GoMA: anverso con obra y reverso diseñado, listas para enviar o coleccionar."
  },
  {
    "image": "/clientes/goma/postal-avioneta.jpg",
    "alt": "Postal de arte coleccionable de GoMA con ilustración de avioneta",
    "title": "Postal de arte «Avioneta»",
    "categoria": "imprenta",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Otra pieza de la colección de postales de GoMA: obra del catálogo adaptada a formato postal con reverso diseñado."
  },
  {
    "image": "/clientes/goma/postal-platano.jpg",
    "alt": "Postal de arte coleccionable de GoMA con ilustración de plátano",
    "title": "Postal de arte «Plátano»",
    "categoria": "imprenta",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Postal de la serie de arte canario de GoMA: color, humor isleño y acabado de imprenta para coleccionar."
  },
  {
    "image": "/trabajos/tarjetas-amparo-modino-ojos.jpg",
    "alt": "Tarjetas de visita de la artista Amparo Modino con ilustración de ojos a franjas de color y monograma AM",
    "title": "Tarjetas de artista, segunda serie",
    "categoria": "imprenta",
    "cliente": "Amparo Modino",
    "descripcion": "Segunda serie de tarjetas para Amparo Modino: su ilustración de ojos a franjas en la cara y monograma AM en el dorso negro."
  },
  {
    "image": "/trabajos/logotipo-reveron-properties.jpg",
    "alt": "Logotipo en dorado y blanco sobre negro para inmobiliaria Reveron Properties",
    "title": "Identidad de marca inmobiliaria",
    "categoria": "branding",
    "cliente": "Reveron Properties",
    "featured": true,
    "descripcion": "Identidad de marca para Reveron Properties: logotipo en dorado sobre negro que posiciona a la inmobiliaria en el segmento premium."
  },
  {
    "image": "/trabajos/promo-servicios-diseno-grafico.jpg",
    "alt": "Gráfica promocional de servicios de diseño gráfico",
    "title": "Gráfica promocional",
    "categoria": "branding",
    "descripcion": "Gráfica promocional de nuestros propios servicios de diseño: predicamos con el ejemplo."
  },
  {
    "image": "/clientes/goma/grafica-artista-miguel.jpg",
    "alt": "Composición gráfica promocional del artista Miguel con retrato, firma y obras",
    "title": "Gráfica promocional de artista",
    "categoria": "branding",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Gráfica promocional del artista Miguel para GoMA: retrato, firma y obra compuestos para cartelería y redes."
  },
  {
    "image": "/clientes/goma/banner-entre-dos-aguas.jpg",
    "alt": "Banner promocional de la exposición Entre Dos Aguas de Miguel Ángel González en la Galería de Arte GoMA",
    "title": "Banner de exposición «Entre Dos Aguas»",
    "categoria": "branding",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Banner digital para la exposición «Entre Dos Aguas» de Miguel Ángel González en GoMA: retrato, título y contacto listos para redes y web."
  },
  {
    "image": "/clientes/goma/tarjetas-goma-mockup.jpg",
    "alt": "Mockup de tarjetas de visita en blanco y negro con el logotipo de la Galería de Arte Moderno GoMA",
    "title": "Papelería corporativa",
    "categoria": "branding",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Papelería corporativa de GoMA: tarjetas en blanco y negro fieles a la identidad de la galería."
  },
  {
    "image": "/trabajos/logo-exencia-la-caleta.jpg",
    "alt": "Logotipo dorado de Exencia La Caleta con círculos concéntricos sobre fondo de mármol azul",
    "title": "Identidad de restaurante",
    "categoria": "branding",
    "cliente": "Exencia La Caleta",
    "descripcion": "Identidad para el restaurante Exencia La Caleta: logotipo dorado con círculos concéntricos y aires de alta cocina."
  },
  {
    "image": "/trabajos/logo-top-arts-news.jpg",
    "alt": "Logotipo de Top Arts News con icono de caballete de pintor y flecha granate sobre fondo negro",
    "title": "Logotipo de medio de arte",
    "categoria": "branding",
    "cliente": "Top Arts News",
    "descripcion": "Logotipo para el medio de arte Top Arts News: caballete y flecha en granate, con versiones para fondo claro y oscuro."
  },
  {
    "image": "/trabajos/logo-optical-mechanical.jpg",
    "alt": "Logotipo de Optical Mechanical Ltd en azul con ojos integrados en la palabra optical",
    "title": "Logotipo de óptica",
    "categoria": "branding",
    "cliente": "Optical Mechanical",
    "descripcion": "Logotipo para Optical Mechanical: los ojos integrados en la propia palabra, porque un logo de óptica debería mirarte."
  },
  {
    "image": "/trabajos/logo-linkduu.jpg",
    "alt": "Logotipo de Linkduu con tipografía redondeada en degradado de azul a violeta y una lupa en la letra L",
    "title": "Logotipo de startup",
    "categoria": "branding",
    "cliente": "Linkduu",
    "descripcion": "Logotipo para la startup Linkduu: degradado azul-violeta y una lupa en la L que cuenta a qué se dedica."
  },
  {
    "image": "/clientes/goma/roll-up-galeria-goma.jpg",
    "alt": "Roll-up negro y rojo de la Galería de Arte Moderno GoMA instalado en su sala de exposiciones",
    "title": "Roll-up de galería de arte",
    "categoria": "soportes-displays",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Roll-up corporativo para GoMA: soporte portátil para la sala y los eventos itinerantes de la galería."
  },
  {
    "image": "/clientes/royal-hideaway/habladores-cenital.jpg",
    "alt": "Hablador de sobremesa en metacrilato transparente con letras corpóreas blancas #RHMoments para el hotel Royal Hideaway Corales Resort",
    "title": "Habladores en metacrilato para hotel",
    "categoria": "soportes-displays",
    "cliente": "Royal Hideaway Corales Resort",
    "featured": true,
    "descripcion": "Habladores de sobremesa para el Royal Hideaway Corales Resort (La Caleta): base y respaldo en metacrilato transparente con letras corpóreas blancas del hashtag #RHMoments, para mesas y puntos de foto del hotel."
  },
  {
    "image": "/clientes/royal-hideaway/habladores-detalle.jpg",
    "alt": "Detalle de las letras corpóreas blancas en metacrilato del hablador #RHMoments, con otro hablador desenfocado al fondo",
    "title": "Detalle de letras corpóreas",
    "categoria": "soportes-displays",
    "cliente": "Royal Hideaway Corales Resort",
    "descripcion": "Corte láser de precisión y montaje a mano: letras con volumen sobre metacrilato transparente, producidas en serie para todo el resort."
  },
  {
    "image": "/clientes/royal-hideaway/habladores-post.jpg",
    "alt": "Composición gráfica de los habladores en metacrilato #RHMoments con el texto habladores en metacrilato",
    "title": "Habladores en metacrilato",
    "categoria": "soportes-displays",
    "cliente": "Royal Hideaway Corales Resort",
    "descripcion": "Un soporte pequeño con mucha presencia: el hashtag del hotel convertido en pieza de mesa que invita al huésped a compartir su estancia."
  },
  {
    "image": "/clientes/goma/bolsa-merchandising-goma.jpg",
    "alt": "Bolsa de merchandising negra y roja de la Galería de Arte Goma con obra de astronauta",
    "title": "Bolsas de merchandising",
    "categoria": "merchandising",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Bolsas de merchandising para GoMA con obra del catálogo: la galería sale a la calle en cada compra."
  },
  {
    "image": "/clientes/barcelo/uniforme-champs-espalda.jpg",
    "alt": "Camiseta de uniforme a rayas verdes y blancas con el logo Champs Sports Bar en la espalda, para el hotel Barceló Teguise",
    "title": "Uniformes para sports bar de hotel",
    "categoria": "textil",
    "cliente": "Barceló Teguise",
    "descripcion": "Confección integral de uniformes para el Champs Sports Bar del Barceló Teguise: diseño de la equipación a rayas, patronaje, tejido técnico y estampado del logo. Del boceto a la prenda puesta."
  },
  {
    "image": "/clientes/barcelo/uniforme-champs-detalle.jpg",
    "alt": "Detalle del cuello de pico y el parche Champs Sports Bar cosido en el uniforme del Barceló Teguise",
    "title": "Detalle de acabados del uniforme",
    "categoria": "textil",
    "cliente": "Barceló Teguise",
    "descripcion": "Los acabados que marcan la diferencia: cuello de pico con ribete, vivo amarillo interior y parche tejido del logo cosido al pecho."
  },
  {
    "image": "/clientes/barcelo/uniforme-champs-post.jpg",
    "alt": "Composición gráfica del uniforme Champs Sports Bar con el texto confección integral de uniformes",
    "title": "Confección integral de uniformes",
    "categoria": "textil",
    "cliente": "Barceló Teguise",
    "descripcion": "Un uniforme llamativo y de calidad es una herramienta de marketing: nos encargamos del diseño y la producción de uniformes para hostelería o cualquier tipo de empresa."
  },
  {
    "image": "/trabajos/ui-app-myai-people.jpg",
    "alt": "Diseño de interfaz del panel de control de la aplicación MyAi People con módulos My Secretary, My Admin, My Events y My Booking",
    "title": "Interfaz de aplicación a medida",
    "categoria": "web-apps",
    "cliente": "MyAi People",
    "descripcion": "Diseño de interfaz para la app MyAi People: panel de control con módulos de secretaría, administración, eventos y reservas, pensado para usarse a diario."
  },
  {
    "image": "/clientes/goma/recorrido-vr-sala.jpg",
    "alt": "Escaneo con visor VR de la Galería de Arte Goma para su visita virtual",
    "title": "Visita virtual de galería de arte",
    "categoria": "3d-vr",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Recorrido de las salas de GoMA con visor VR para construir el gemelo digital de la galería."
  },
  {
    "image": "/clientes/goma/visita-virtual-obra.jpg",
    "alt": "Digitalización obra a obra con visor VR en la Galería Goma",
    "title": "Digitalización de exposición",
    "categoria": "3d-vr",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Digitalización obra a obra de las exposiciones de GoMA para su visita virtual: el arte, accesible desde cualquier lugar."
  },
  {
    "image": "/clientes/goma/captura-3d-galeria.jpg",
    "alt": "Mapeado 3D de la galería con Meta Quest 3",
    "title": "Mapeado 3D del espacio",
    "categoria": "3d-vr",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Mapeado 3D del espacio de la galería con Meta Quest 3: la base técnica de la visita virtual."
  },
  {
    "image": "/clientes/goma/render-3d-artists-corner.jpg",
    "alt": "Render 3D del espacio The Artist's Corner de la Galería de Arte Goma",
    "title": "Render 3D «The Artist's Corner»",
    "categoria": "3d-vr",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Render 3D del espacio «The Artist's Corner» de GoMA: visualización fotorrealista del rincón antes de construirlo."
  },
  {
    "image": "/clientes/goma/render-3d-interior-galeria.jpg",
    "alt": "Render 3D fotorrealista del interior de la Galería de Arte Goma con obras y esculturas",
    "title": "Render 3D fotorrealista de galería",
    "categoria": "3d-vr",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Render 3D fotorrealista del interior de la galería GoMA: obras, esculturas y luz simuladas al detalle."
  },
  {
    "image": "/clientes/goma/render-3d-entrada-galeria.jpg",
    "alt": "Render 3D de la sala de exposiciones de la Galería GoMA con vista hacia la entrada",
    "title": "Render 3D hacia la entrada",
    "categoria": "3d-vr",
    "cliente": "Galería de Arte Goma",
    "descripcion": "Segunda vista del render 3D de GoMA, mirando hacia la entrada: la misma sala, otro recorrido para la visita virtual."
  }
]

/** Selección que se muestra en la home (sección "Proyectos que dejan huella"). */
export const destacados: Trabajo[] = [
  "/trabajos/menu-the-beach-club.jpg",
  "/trabajos/impresion-lienzo-autobus.jpg",
  "/trabajos/tarjetas-marmoles-el-diamante.jpg",
  "/trabajos/flyers-moonlight-party.jpg",
  "/trabajos/carta-bebidas-drop-inn.jpg",
  "/trabajos/carteles-pvc-estilo-pizarra.jpg",
  "/trabajos/senaletica-resort-abama.jpg",
  "/trabajos/lona-gimnasio-full-fitness.jpg",
  "/trabajos/rotulacion-helicoptero-helidream.jpg",
]
  .map((src) => trabajos.find((t) => t.image === src))
  .filter((t): t is Trabajo => !!t)

/** Trabajos de unas categorías, con los destacados primero. */
export function trabajosDe(categorias: readonly Categoria[], limit?: number) {
  const list = trabajos
    .filter((t) => categorias.includes(t.categoria))
    .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
  return limit ? list.slice(0, limit) : list
}
