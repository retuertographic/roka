# rokacreativa.com — investigación del clon

Origen: https://www.rokacreativa.com (Next.js 16 + shadcn/ui base-nova + Tailwind v4 + motion, desplegado en Vercel).

## Mapa de rutas

| Origen | Local | Ficheros principales |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | `hero`, `services`, `portfolio`, `casos-home`, `clientes-marquee`, `contact` |
| `/servicios` | `src/app/servicios/page.tsx` | `servicio-section`, `data/servicios.ts` |
| `/trabajos` | `src/app/trabajos/page.tsx` | `trabajos-gallery`, `trabajo-lightbox`, `data/trabajos.ts` |
| `/casos-de-exito` | `src/app/casos-de-exito/page.tsx` | `caso-article`, `data/casos.ts` |
| `/privacidad`, `/aviso-legal`, `/cookies` | `src/app/<ruta>/page.tsx` | `legal/*.tsx` |
| `/api/contact` (POST) | `src/app/api/contact/route.ts` | reenvío por Resend |

Componentes en `src/components/sites/roka/`, imágenes en `public/` con las mismas rutas que el original (`/trabajos/*`, `/clientes/*`).

## Cómo se extrajo

- HTML SSR de las 7 páginas (todas las del sitemap + legales enlazadas en el pie).
- Payload RSC (`self.__next_f`) → árbol de React → JSX con un conversor propio; de ahí salen footer, páginas legales y los datos de los 11 casos.
- Chunks JS de cliente → datos completos de 88 trabajos, 9 servicios, categorías y la lógica de Hero, Navbar, modales, visor, formulario y banner de cookies.
- 105 imágenes descargadas sin recomprimir; fuentes Geist, Geist Mono y Space Grotesk vía `next/font/google`.

## Verificación

Capturas a 1440×900 y 390×844 tras recorrer la página con la rueda del ratón. Altura de página original → clon:
`/` 7669 → 7668 · `/servicios` 6481 → 6481 · `/trabajos` 15138 → 15139 · `/casos-de-exito` 11948 → 11949 · `/privacidad` 1452 → 1452 px.
Comparativas (izquierda original, derecha clon): `compare-*.jpg`.

Interacciones probadas: modales de servicio, visor de trabajos (home y galería con flechas), menú móvil, banner de cookies, formulario (devuelve error 503 sin `RESEND_API_KEY`, como debe), sin overflow horizontal en móvil.

## Diferencias conocidas

- Vercel Analytics/Speed Insights del original no se incluyen (dependen del despliegue en Vercel).
- El formulario necesita `RESEND_API_KEY` (y opcionalmente `CONTACT_TO`, `CONTACT_FROM`).

## Optimización e informe (fase 2)

- Informe: [`informe-mejoras.md`](informe-mejoras.md), versión maquetada A4 en
  [`informe/informe.html`](informe/informe.html), [PDF](Informe-mejoras-web-Roka-Creativa.pdf) y
  [PPTX](Informe-mejoras-web-Roka-Creativa.pptx).
- Métricas brutas (mediana de 3 pases): [`metricas/`](metricas/) — `original.json`,
  `optimizada.json` y auditorías axe.
- Reproducir:
  1. `npm run build`, copiar `public/` y `.next/static` a `.next/standalone/` y arrancar
     `PORT=3100 node .next/standalone/server.js`.
  2. `node scripts/measure-performance.cjs http://localhost:3100 optimizada 3` (y lo mismo con
     `https://www.rokacreativa.com original`).
  3. Copiar los JSON a `metricas/`, ejecutar `python3 docs/research/rokacreativa/informe/build.py`
     e imprimir `informe.html` a PDF con Chromium (A4, sin márgenes, con fondos).

## Informe de situación, mejoras y novedades (fase 3)

- Tres estados (situación actual → mejoras → novedades): [`informe/informe-novedades.html`](informe/informe-novedades.html),
  [PDF](Informe-situacion-mejoras-novedades-Roka-Creativa.pdf) y
  [PPTX](Informe-situacion-mejoras-novedades-Roka-Creativa.pptx).
- Métricas de la web publicada en roka.retuertographicdesign.com: `metricas/publicada.json` (páginas existentes),
  `metricas/novedades.json` (páginas nuevas) y `metricas/axe-novedades.json`.
- Reproducir: `PAGES="/,/servicios/,/trabajos/,/casos-de-exito/" node scripts/measure-performance.cjs https://roka.retuertographicdesign.com publicada 3`
  (y lo mismo con las rutas nuevas y la etiqueta `novedades`), copiar los JSON a `metricas/` y ejecutar
  `python3 docs/research/rokacreativa/informe/build_novedades.py`.
