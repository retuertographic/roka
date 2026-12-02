# Informe de mejoras — web optimizada de Roka Creativa frente a la versión original

- Versión original: https://www.rokacreativa.com (Next.js en Vercel)
- Versión nueva: este repositorio (Next.js 16, clon 1:1 optimizado; servidor de producción `standalone`)
- Fecha de medición: 2 de diciembre de 2026

## Metodología

Chromium (Playwright), sin caché, en escritorio (1440×900) y en móvil emulado (390×844, red 4G
con 150 ms de latencia y 10 Mbit/s, CPU ralentizada ×4). Tres pases por página; se muestra la
mediana. Páginas: Inicio, Servicios, Trabajos y Casos de éxito. Son mediciones de laboratorio
orientativas, no datos de usuarios reales (Core Web Vitals de campo).

La nueva web se midió en un servidor local de producción y el original en Vercel. Por eso no se
compara el tiempo de respuesta del servidor (TTFB): en el original es de 50–170 ms, una parte
pequeña del LCP. En móvil, la latencia emulada de 150 ms se aplica igual a las dos versiones.

## 1. Resumen

El original ya era una web moderna (Next.js en Vercel) y rápida en escritorio. La versión nueva
mantiene su diseño y su contenido —comparados página a página a 1440 px y 390 px— y mejora lo que
quedaba por mejorar. Muestra el contenido principal **2,6 veces antes en móvil**, pesa **un 35 %
menos de media** (hasta un −47 %) y **ya no salta mientras cargan las fotos**. Además corrige un
fallo del visor de trabajos, completa el SEO técnico y añade cabeceras de seguridad.

## 2. Rendimiento (mediana de 3 pases)

| Página | Peso | Peticiones | Contenido principal (LCP) | Estabilidad (CLS) | Ahorro |
|---|---|---|---|---|---|
| Inicio · escritorio | 1,36 → **0,78 MB** | 66 → **44** | 1,7 → **0,3 s** | 0,00 → **0,00** | −43 % |
| Inicio · móvil | 0,88 → **0,50 MB** | 40 → **24** | 2,7 → **1,1 s** | 0,00 → **0,00** | −43 % |
| Servicios · escritorio | 0,90 → **0,69 MB** | 61 → **49** | 0,6 → **0,1 s** | 0,00 → **0,00** | −24 % |
| Servicios · móvil | 0,76 → **0,59 MB** | 42 → **33** | 2,0 → **0,6 s** | 0,00 → **0,00** | −22 % |
| Trabajos · escritorio | 1,60 → **0,99 MB** | 71 → **54** | 1,5 → **0,1 s** | 0,00 → **0,00** | −38 % |
| Trabajos · móvil | 0,93 → **0,70 MB** | 37 → **29** | 2,2 → **0,8 s** | 0,00 → **0,00** | −25 % |
| Casos de éxito · escritorio | 1,69 → **0,89 MB** | 71 → **48** | 1,2 → **0,1 s** | 0,00 → **0,00** | −47 % |
| Casos de éxito · móvil | 1,28 → **0,76 MB** | 36 → **28** | 2,2 → **1,0 s** | 0,00 → **0,00** | −41 % |

Umbrales de Google para una experiencia "buena": LCP ≤ 2,5 s y CLS ≤ 0,1. El original suspende
el LCP en la home móvil (2,7 s). La nueva web cumple ambos umbrales en todas las páginas, con
margen: su peor LCP es de 1,1 s.

Desglose de la home en escritorio (transferido, comprimido): imágenes 685 → 241 KB,
JavaScript propio 270 → 207 KB, fuentes 75 → 52 KB.

**Saltos de maquetación al hacer scroll.** En el original, cada foto del portfolio reserva un
hueco de 4:3 que no coincide con su formato real. La página "crece" mientras cargan las imágenes:
+2.308 px en /trabajos en escritorio y +6.238 px en móvil, y +759 px en /casos-de-exito. En la
nueva web el hueco es exacto y la altura no cambia (0 px).

### Optimizaciones aplicadas

- **Contenido visible sin esperar al JavaScript**: el hero y las cabeceras se animan con CSS, y
  las animaciones de aparición solo ocultan lo que está por debajo del primer pantallazo. Antes,
  el logo y los titulares empezaban invisibles hasta que React terminaba de cargar.
- **Imágenes AVIF/WebP**: con un JPEG de 640 px, el AVIF pesa un 42 % menos que el WebP. Además,
  caché de un año para las fotos y tamaños adecuados para móvil.
- **Dimensiones reales de cada foto** (102 imágenes), para reservar el hueco exacto.
- **Menos JavaScript**: se elimina la librería de animación `motion` y se sustituye por CSS más
  un IntersectionObserver. JavaScript propio: 270 → 207 KB en la home.
- **Google Ads diferido**: el script de 166 KB se descarga cuando la página ya ha cargado, no
  durante la carga. Las conversiones (formulario y teléfono) siguen funcionando.
- **Tipografías**: se elimina Geist Mono, que se descargaba en todas las páginas sin usarse.

## 3. SEO y visibilidad en buscadores e IA

| Elemento | Original | Nueva web |
|---|---|---|
| Canonical | No | Sí, en cada página |
| Título al compartir en redes (Open Graph) | El mismo en todas las páginas | Específico por página |
| Datos estructurados | LocalBusiness y WebSite | Además: horario, zona de servicio, redes sociales, **BreadcrumbList** en las páginas interiores e **ItemList** con los 9 servicios |
| Título principal `<h1>` | Falta en /casos-de-exito | Uno por página |
| Meta descripción de Casos de éxito | Solo cita 2 clientes (Helidream y Goma) | Cita los 11 casos |
| sitemap.xml | Sin fecha de actualización | Con `lastModified` |
| llms.txt | No existe (404) | Resumen de la empresa, páginas y casos para IA |
| robots.txt | Sí | Sí, y excluye `/api/` |

## 4. Seguridad, privacidad y legal

| Aspecto | Original | Nueva web |
|---|---|---|
| HTTPS forzado (HSTS) | Sí, sin `includeSubDomains` | Sí, con subdominios y `preload` |
| Protección frente a incrustación (clickjacking) | No | `X-Frame-Options: SAMEORIGIN` |
| `X-Content-Type-Options` | No | `nosniff` |
| Referrer-Policy y Permissions-Policy | No | Sí (cámara, micrófono y geolocalización desactivados) |
| Cabecera `X-Powered-By` | — | Desactivada |
| Cookies al entrar | Ninguna | Ninguna |
| Aviso de cookies | Aceptar / Rechazar, modo de consentimiento de Google | Igual (se conserva) |
| Formulario de contacto | Validación en servidor | Además, campo trampa antispam (honeypot) |

## 5. Accesibilidad

- Auditoría automática axe-core (WCAG 2.1 AA y buenas prácticas): **0 incidencias** en las cinco
  páginas revisadas. El original tiene una en todas (dos menús de navegación sin nombre).
- Jerarquía de encabezados correcta, con un `<h1>` por página.
- El visor de /trabajos responde a las flechas ← → del teclado. En el original no funcionaban
  (solo los botones).
- Sin JavaScript, todo el contenido sigue siendo visible.
- Se respeta "reducir movimiento" del sistema: sin animaciones de entrada, rejilla ni marquesina.

## 6. Mantenimiento

- Código versionado en git, con lint, comprobación de tipos y build (`npm run check`).
- Datos separados del diseño: trabajos (88), casos (11) y servicios (9) en ficheros de datos
  (`src/components/sites/roka/data/`).
- Script para regenerar las dimensiones de las imágenes al añadir fotos
  (`python3 scripts/image-sizes.py`).

## 7. Pendiente y limitaciones

- **Formulario**: configurar `RESEND_API_KEY`, `CONTACT_TO` y `CONTACT_FROM` (con el dominio
  verificado en Resend) en el hosting. Sin ellas, el formulario muestra el aviso de error con el
  email de contacto.
- **Publicación**: desplegar en Vercel (u otro hosting Node) y apuntar rokacreativa.com.
  Canonical, sitemap, llms.txt y datos estructurados ya usan ese dominio.
- **Consentimiento**: se mantiene el modo de consentimiento avanzado de Google. El script se
  descarga antes del consentimiento y envía avisos sin cookies. Si se prefiere no contactar con
  Google hasta que el usuario acepte (modo básico), es un cambio pequeño, aunque reduce el
  modelado de conversiones.
- **Política de seguridad de contenidos (CSP)**: no se ha activado porque Google Ads necesita
  orígenes y scripts en línea concretos. Conviene añadirla tras el despliegue y probarla.
- **Vercel Analytics / Speed Insights**: el original los carga. No se han incluido; se pueden
  reactivar al desplegar en Vercel.
- **Datos reales**: tras publicar, revisar Core Web Vitals de campo en Search Console. Estas
  mediciones son de laboratorio.
