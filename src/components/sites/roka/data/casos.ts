// Casos de éxito (página /casos-de-exito y resumen en la home).

export type FotoCaso = { src: string; alt: string; caption: string }

export type Caso = {
  cliente: string
  /** Logo del cliente; `logoSize: "lg"` para logos cuadrados/altos. */
  logo?: { src: string; alt: string; width: number; height: number }
  logoSize?: "md" | "lg"
  descripcion: string
  servicios: string[]
  fotos: FotoCaso[]
}

export const casos: Caso[] = [
  {
    "cliente": "Helidream Helicopters",
    "logo": {
      "src": "/clientes/logos/helidream.png",
      "alt": "Logo de Helidream Helicopters",
      "width": 200,
      "height": 48
    },
    "descripcion": "Imagen exterior integral para la compañía de vuelos turísticos en helicóptero de Adeje: desde el rótulo del hangar hasta el último vinilo de la flota.",
    "servicios": [
      "Lonas gran formato",
      "Vallas publicitarias",
      "Rotulación de flota",
      "Rótulos corpóreos",
      "Cartelería PLV"
    ],
    "fotos": [
      {
        "src": "/clientes/helidream/lona-gran-formato.jpg",
        "alt": "Lona de gran formato en fachada para Helidream Helicopters",
        "caption": "Lona publicitaria de gran formato — impresión, refuerzo e instalación en fachada"
      },
      {
        "src": "/clientes/helidream/valla-sky-experience.jpg",
        "alt": "Valla publicitaria Feel the Sky Experience",
        "caption": "Valla horizontal «Feel the Sky Experience» — campaña de publicidad exterior"
      },
      {
        "src": "/clientes/helidream/rotulo-fachada-hangar.jpg",
        "alt": "Rótulo corpóreo en la fachada del hangar de Helidream",
        "caption": "Rótulo corpóreo retroiluminado en la fachada del hangar"
      },
      {
        "src": "/clientes/helidream/vinilo-furgoneta-lateral.jpg",
        "alt": "Furgoneta rotulada con vinilo de Helidream",
        "caption": "Rotulación integral de flota — vinilo de corte y franjas en furgonetas"
      },
      {
        "src": "/clientes/helidream/rotulo-corporeo-interior.jpg",
        "alt": "Rótulo corpóreo interior con letras recortadas y logo en metacrilato",
        "caption": "Rótulo corpóreo interior — letras recortadas y logo en metacrilato"
      },
      {
        "src": "/clientes/helidream/totems-qr-multiidioma.jpg",
        "alt": "Tótems expositores con código QR en varios idiomas",
        "caption": "Tótems rígidos con QR multiidioma para punto de venta"
      },
      {
        "src": "/clientes/helidream/helicoptero-sky-experience-lateral.jpg",
        "alt": "Helicóptero Bell 206 con la rotulación Sky Experience en granate, dorado y blanco",
        "caption": "Rotulación integral del helicóptero — vinilo Sky Experience en granate y dorado"
      },
      {
        "src": "/clientes/helidream/flota-rotulada-furgoneta-y-helicoptero.jpg",
        "alt": "Furgoneta corporativa y helicóptero rotulados en el hangar del Helipuerto de Adeje",
        "caption": "La flota completa: furgoneta y helicóptero con imagen unificada en el hangar"
      },
      {
        "src": "/clientes/helidream/rotulacion-trasera-furgoneta.jpg",
        "alt": "Puertas traseras de la furgoneta con logo, teléfono, web y submarca Sky Experience",
        "caption": "Rotulación trasera de la furgoneta — logo, contacto y submarca Sky Experience"
      },
      {
        "src": "/clientes/helidream/rotulacion-capo-coche.jpg",
        "alt": "Capó del coche corporativo rotulado con el logo Helidream y la franja Sky Experience",
        "caption": "Coche corporativo — vinilo de capó con logo, web y franja Sky Experience"
      }
    ],
    "logoSize": "lg"
  },
  {
    "cliente": "Galería de Arte Goma",
    "descripcion": "Socio creativo integral de la galería: digitalizamos el espacio con visores de realidad virtual para ofrecer visitas virtuales de las exposiciones, y firmamos su gráfica — carteles de eventos, postales de arte coleccionables y promoción de artistas.",
    "servicios": [
      "Escaneo con VR",
      "Visitas virtuales",
      "Renders 3D",
      "Diseño gráfico",
      "Cartelería de eventos",
      "Imprenta de eventos",
      "Postales y merchandising",
      "Soportes y displays"
    ],
    "fotos": [
      {
        "src": "/clientes/goma/visita-virtual-obra.jpg",
        "alt": "Operador con visor de realidad virtual digitalizando una obra en la Galería Goma",
        "caption": "Digitalización de la exposición obra a obra para la visita virtual"
      },
      {
        "src": "/clientes/goma/recorrido-vr-sala.jpg",
        "alt": "Recorrido con visor VR por la sala principal de la galería",
        "caption": "Recorrido de las salas para construir el gemelo digital 3D"
      },
      {
        "src": "/clientes/goma/captura-3d-galeria.jpg",
        "alt": "Mapeado 3D de la galería con visor Meta Quest",
        "caption": "Mapeado del espacio con Meta Quest 3 y controladores"
      },
      {
        "src": "/clientes/goma/cartel-green-blue-connection.jpg",
        "alt": "Cartel del evento Green Blue Connection de GoMA Events",
        "caption": "Cartel de la exposición «Green Blue Connection» — GoMA Events"
      },
      {
        "src": "/clientes/goma/postal-astronauta.jpg",
        "alt": "Postal coleccionable de arte con anverso y reverso diseñados y sello 100% Arte Canario",
        "caption": "Postales de arte coleccionables con sello «100% Arte Canario»"
      },
      {
        "src": "/clientes/goma/grafica-artista-miguel.jpg",
        "alt": "Gráfica promocional del artista Miguel con retrato, firma y obras",
        "caption": "Gráfica promocional de artista para exposiciones y redes"
      },
      {
        "src": "/clientes/goma/render-3d-interior-galeria.jpg",
        "alt": "Render 3D fotorrealista del interior de la Galería de Arte Goma con obras y esculturas",
        "caption": "Render 3D fotorrealista del interior de la galería"
      },
      {
        "src": "/clientes/goma/roll-up-galeria-goma.jpg",
        "alt": "Roll-up negro y rojo de la Galería de Arte Moderno GoMA en su sala de exposiciones",
        "caption": "Roll-up corporativo para la sala y eventos itinerantes"
      },
      {
        "src": "/clientes/goma/bolsa-merchandising-goma.jpg",
        "alt": "Bolsa de merchandising negra y roja de la Galería de Arte Goma con obra de astronauta",
        "caption": "Bolsas de merchandising con obra del catálogo de la galería"
      }
    ]
  },
  {
    "cliente": "Naviera Armas",
    "logo": {
      "src": "/clientes/logos/naviera-armas.png",
      "alt": "Logo de Naviera Armas",
      "width": 200,
      "height": 48
    },
    "descripcion": "Gráfica a bordo para la naviera canaria: diseñamos, imprimimos e instalamos el córner Coffee Break Nespresso de sus ferris, trabajando con el barco en servicio y sin interrumpir las travesías.",
    "servicios": [
      "Vinilo impreso gran formato",
      "Instalación sobre PVC",
      "Decoración de interiores",
      "Trabajo a bordo"
    ],
    "fotos": [
      {
        "src": "/trabajos/mural-nespresso-coffee-break.jpg",
        "alt": "Mural de vinilo impreso del córner Coffee Break Nespresso a bordo de un ferry de Naviera Armas",
        "caption": "Mural Coffee Break Nespresso — vinilo impreso a medida para la sala del ferry"
      },
      {
        "src": "/clientes/naviera-armas/mural-nespresso-panoramica.jpg",
        "alt": "Vista completa del córner Coffee Break Nespresso con la máquina y el mural de vinilo",
        "caption": "El córner completo: vinilo sobre PVC integrado con la máquina y la iluminación"
      },
      {
        "src": "/clientes/naviera-armas/mural-nespresso-instalacion.jpg",
        "alt": "Instalador de Roka Creativa aplicando el vinilo del mural a bordo",
        "caption": "Instalación a mano a bordo, con el barco en servicio"
      }
    ],
    "logoSize": "md"
  },
  {
    "cliente": "Abama Resort",
    "logo": {
      "src": "/clientes/logos/abama.png",
      "alt": "Logo de Abama Resort",
      "width": 200,
      "height": 48
    },
    "descripcion": "Señalética exterior para el resort de lujo de Guía de Isora: postes y cartelas en madera con rotulación en vinilo, diseñadas para orientar al huésped sin romper la estética del jardín.",
    "servicios": [
      "Señalética exterior",
      "Rotulación sobre madera",
      "Vinilo de corte",
      "Diseño de iconografía"
    ],
    "fotos": [
      {
        "src": "/trabajos/senaletica-resort-abama.jpg",
        "alt": "Señalética direccional exterior sobre postes de madera en el resort Abama",
        "caption": "Señalética direccional en madera integrada en el paisaje del resort"
      },
      {
        "src": "/clientes/abama/senaletica-madera-jardin.jpg",
        "alt": "Poste de señalética en madera con flechas hacia Spa, Golf y Gym entre la vegetación",
        "caption": "Poste Spa · Golf · Gym instalado entre los jardines"
      },
      {
        "src": "/clientes/abama/senaletica-madera-post.jpg",
        "alt": "Composición gráfica de la señalética en madera diseñada para Abama",
        "caption": "El diseño: iconografía propia y tipografía legible a distancia"
      }
    ],
    "logoSize": "lg"
  },
  {
    "cliente": "H10 Hotels",
    "logo": {
      "src": "/clientes/logos/h10.png",
      "alt": "Logo de H10 Hotels",
      "width": 200,
      "height": 48
    },
    "descripcion": "Gráfica para la cadena hotelera en Tenerife Sur: señalética exterior en fenólico y vinilo para las zonas de piscina del H10 Atlantic Sunset y material impreso para sus eventos.",
    "servicios": [
      "Señalética exterior",
      "Fenólico + vinilo",
      "Cartelería bilingüe",
      "Flyers de eventos"
    ],
    "fotos": [
      {
        "src": "/clientes/h10/senaletica-piscina-mar.jpg",
        "alt": "Cartel de señalética de piscina solo para adultos del H10 Atlantic Sunset con el mar de fondo",
        "caption": "Señalética de piscina en fenólico y vinilo — H10 Atlantic Sunset"
      },
      {
        "src": "/clientes/h10/senaletica-piscina-jardin.jpg",
        "alt": "Cartel de piscina solo para adultos entre la vegetación junto a las sombrillas",
        "caption": "Instalada entre los jardines de la zona de piscina"
      },
      {
        "src": "/clientes/h10/senaletica-piscina-post.jpg",
        "alt": "Composición gráfica de la señalética en fenólico y vinilo diseñada para H10",
        "caption": "Soporte fenólico con vinilo impreso: resistente a sol, salitre y cloro"
      },
      {
        "src": "/trabajos/flyers-moonlight-party.jpg",
        "alt": "Flyers para la fiesta Moonlight Party de H10 Hotels",
        "caption": "Flyers para la Moonlight Party — gráfica de evento para el hotel"
      }
    ],
    "logoSize": "md"
  },
  {
    "cliente": "Barceló Teguise",
    "logo": {
      "src": "/clientes/logos/barcelo.png",
      "alt": "Logo de Barceló Teguise",
      "width": 200,
      "height": 48
    },
    "descripcion": "Un uniforme llamativo y de calidad es una herramienta de marketing. Para el Champs Sports Bar del hotel nos encargamos de todo: diseño de la equipación, patronaje, tejido y estampado — del boceto a la prenda puesta.",
    "servicios": [
      "Diseño de uniformes",
      "Confección integral",
      "Estampación textil",
      "Parches tejidos"
    ],
    "fotos": [
      {
        "src": "/clientes/barcelo/uniforme-champs-espalda.jpg",
        "alt": "Camiseta de uniforme a rayas verdes y blancas con el logo Champs Sports Bar en la espalda",
        "caption": "Equipación Champs Sports Bar — diseño y confección integral"
      },
      {
        "src": "/clientes/barcelo/uniforme-champs-detalle.jpg",
        "alt": "Detalle del cuello de pico y el parche Champs Sports Bar cosido en el uniforme",
        "caption": "Acabados: cuello con ribete, vivo interior y parche tejido al pecho"
      },
      {
        "src": "/clientes/barcelo/uniforme-champs-post.jpg",
        "alt": "Composición gráfica del uniforme Champs Sports Bar",
        "caption": "Confección integral de uniformes para hostelería"
      }
    ],
    "logoSize": "md"
  },
  {
    "cliente": "Super Llave",
    "logo": {
      "src": "/clientes/logos/super-llave.png",
      "alt": "Logo de Super Llave",
      "width": 200,
      "height": 48
    },
    "descripcion": "Renovación integral de la fachada de la cerrajería: de un escaparate saturado de vinilos a un local en composite negro con rótulo retroiluminado e iconografía de servicios. Diseño e instalación, con un solo proveedor.",
    "servicios": [
      "Fachada comercial",
      "Revestimiento composite",
      "Rótulo luminoso",
      "Vinilos de escaparate"
    ],
    "fotos": [
      {
        "src": "/clientes/super-llave/fachada-despues.jpg",
        "alt": "Fachada comercial renovada de la cerrajería Super Llave en negro con rótulo e iconos de servicios",
        "caption": "Después: fachada en composite negro, rótulo e iconografía en vinilo"
      },
      {
        "src": "/clientes/super-llave/fachada-antes.jpg",
        "alt": "Fachada de la cerrajería Super Llave antes de la reforma, con vinilos antiguos",
        "caption": "Antes: escaparate saturado de vinilos y carteles sin jerarquía"
      },
      {
        "src": "/clientes/super-llave/fachada-post.jpg",
        "alt": "Composición gráfica de la fachada comercial de Super Llave",
        "caption": "Fachadas comerciales: diseño e instalación"
      }
    ],
    "logoSize": "md"
  },
  {
    "cliente": "Royal Hideaway Corales Resort",
    "logo": {
      "src": "/clientes/logos/royal-hideaway.png",
      "alt": "Logo de Royal Hideaway Corales Resort",
      "width": 200,
      "height": 48
    },
    "descripcion": "Piezas de detalle para el resort de lujo de La Caleta: habladores en metacrilato con letras corpóreas del hashtag #RHMoments y porta menús de cartoné con barniz UVI selectivo para su restaurante.",
    "servicios": [
      "Habladores de sobremesa",
      "Metacrilato y letras corpóreas",
      "Porta menús",
      "Barniz UVI selectivo"
    ],
    "fotos": [
      {
        "src": "/clientes/royal-hideaway/porta-menu-post.jpg",
        "alt": "Porta menú negro con reserva UVI con ilustración de pez con pajarita y olas en azul",
        "caption": "Porta menú con reserva UVI — cartoné negro mate e ilustración propia"
      },
      {
        "src": "/clientes/royal-hideaway/porta-menu-detalle.jpg",
        "alt": "Detalle del barniz UVI selectivo con olas azules sobre la tapa negra del porta menú",
        "caption": "El acabado de cerca: barniz UVI brillante sobre negro mate"
      },
      {
        "src": "/clientes/royal-hideaway/habladores-cenital.jpg",
        "alt": "Hablador de sobremesa en metacrilato con letras corpóreas blancas #RHMoments",
        "caption": "Hablador #RHMoments — metacrilato transparente y letras corpóreas blancas"
      },
      {
        "src": "/clientes/royal-hideaway/habladores-detalle.jpg",
        "alt": "Detalle de las letras corpóreas del hablador #RHMoments",
        "caption": "Corte láser y montaje a mano, producidos en serie para todo el resort"
      },
      {
        "src": "/clientes/royal-hideaway/habladores-post.jpg",
        "alt": "Composición gráfica de los habladores en metacrilato #RHMoments",
        "caption": "Habladores en metacrilato: pequeño formato, mucha presencia"
      }
    ],
    "logoSize": "md"
  },
  {
    "cliente": "Jocar Rent a Car",
    "logo": {
      "src": "/clientes/logos/jocar.png",
      "alt": "Logo de Jocar Rent a Car",
      "width": 200,
      "height": 48
    },
    "descripcion": "Publicidad exterior para la empresa de alquiler, venta y renting de vehículos: lona con ojales diseñada, impresa en gran formato e instalada en su fachada, legible desde la carretera.",
    "servicios": [
      "Lona con ojales",
      "Impresión gran formato",
      "Instalación en fachada",
      "Diseño gráfico"
    ],
    "fotos": [
      {
        "src": "/clientes/jocar/lona-instalada.jpg",
        "alt": "Lona publicitaria con ojales de Jocar Rent a Car instalada en la fachada",
        "caption": "Lona con ojales instalada — logo y servicios legibles desde la carretera"
      },
      {
        "src": "/clientes/jocar/lona-instalacion.jpg",
        "alt": "Instalador de Roka Creativa fijando la lona de Jocar en la fachada",
        "caption": "Montaje en altura: lona tensada y fijada por los ojales"
      },
      {
        "src": "/clientes/jocar/lona-post.jpg",
        "alt": "Composición gráfica de la lona con ojales de Jocar",
        "caption": "Lona con ojales: diseño, impresión e instalación"
      }
    ],
    "logoSize": "md"
  },
  {
    "cliente": "León Tours",
    "logo": {
      "src": "/clientes/logos/leon-tours.png",
      "alt": "Logo de León Tours",
      "width": 200,
      "height": 48
    },
    "descripcion": "Rotulación integral del minibús de la empresa de excursiones: gráfica en rojo y amarillo diseñada para la Mercedes Sprinter y aplicada en vinilo de fundición, para que la flota anuncie sus rutas allá donde aparque.",
    "servicios": [
      "Rotulación de vehículos",
      "Vinilo de corte",
      "Vinilo de fundición",
      "Diseño de flota"
    ],
    "fotos": [
      {
        "src": "/trabajos/rotulacion-minibus-leon-tours.jpg",
        "alt": "Minibús Mercedes Sprinter rotulado en vinilo para León Tours",
        "caption": "Minibús Sprinter rotulado — gráfica en rojo y amarillo con el logotipo"
      },
      {
        "src": "/clientes/leon-tours/minibus-detalle.jpg",
        "alt": "Detalle del lateral del minibús de León Tours con las franjas y el logotipo en vinilo",
        "caption": "El lateral de cerca: vinilo de corte siguiendo las líneas de la carrocería"
      },
      {
        "src": "/clientes/leon-tours/minibus-post.jpg",
        "alt": "Composición gráfica del minibús de León Tours rotulado",
        "caption": "Rotulación en vinilo para vehículos: diseño, impresión y aplicación"
      }
    ],
    "logoSize": "md"
  },
  {
    "cliente": "Blue Oasis",
    "descripcion": "Rótulo de letras corpóreas para la fachada de Blue Oasis: logotipo y tipografía fabricados con volumen, lacados en azul e instalados con separadores para que el relieve proyecte sombra y se lea desde lejos.",
    "servicios": [
      "Letras corpóreas",
      "Rótulo de fachada",
      "Lacado en color",
      "Instalación"
    ],
    "fotos": [
      {
        "src": "/clientes/blue-oasis/letras-corporeas-fachada.jpg",
        "alt": "Letras corpóreas azules del rótulo Blue Oasis instaladas en la fachada",
        "caption": "Letras corpóreas lacadas en azul, instaladas con separadores sobre la fachada"
      },
      {
        "src": "/clientes/blue-oasis/letras-corporeas-post.jpg",
        "alt": "Composición gráfica del rótulo de letras corpóreas de Blue Oasis",
        "caption": "Del vectorial a la pared: fabricación y montaje nivelado sobre plantilla"
      }
    ]
  }
]
