"""Genera informe.html (A4) a partir de las métricas de ../metricas/.

Uso: python3 docs/research/rokacreativa/informe/build.py
PDF: se imprime con Chromium (ver README de docs/research/rokacreativa).
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
MET = os.path.join(HERE, "..", "metricas")
orig = json.load(open(os.path.join(MET, "original.json")))
new = json.load(open(os.path.join(MET, "optimizada.json")))

PAGES = [("/", "Inicio"), ("/servicios", "Servicios"), ("/trabajos", "Trabajos"), ("/casos-de-exito", "Casos de éxito")]
PROFILES = [("desktop", "escritorio"), ("mobile", "móvil")]
ROWS = [(f"{p} · {pr}", name, label) for p, name in PAGES for pr, label in PROFILES]

FOOT = "Retuerto Graphic Design · Ricardo Retuerto Barrera | Spain-Germany | 0034 922 971 723 · 0049 30 31878629 · retuertographicdesign.com"
HEAD = '<header class="ph"><img src="assets/rgd-logo.png" alt="Retuerto Graphic Design"><span>Informe de mejoras · Web Roka Creativa</span></header>'


def es(x, d=1):
    return f"{x:.{d}f}".replace(".", ",")


def mb(kb):
    return es(kb * 1024 / 1e6, 2)


def page(n, body):
    return f'<section class="page">{HEAD}<div class="pc">\n{body}\n</div><footer class="pf"><span>{FOOT}</span><b>{n:02d}</b></footer></section>\n'


def chart(title, metric, maxv, ticks, unit, fmt, threshold=None):
    grid = "".join(f'<span style="left:{100 * t / maxv:.2f}%"><i>{es(t, 0) if t == int(t) else es(t)} {unit}</i></span>' for t in ticks)
    th = ""
    if threshold:
        th = f'<div class="chart-th" style="left:calc(38mm + (100% - 38mm) * {threshold[0] / maxv:.4f})"><b>{threshold[1]}</b></div>'
    rows = ""
    for key, name, label in ROWS:
        a, b = metric(orig[key]), metric(new[key])
        wa, wb = 100 * a / maxv, 100 * b / maxv
        rows += (
            f'<div class="chart-row"><div class="chart-label"><strong>{name}</strong> {label}</div><div class="chart-bars">'
            f'<div class="bar o" style="width:{wa:.2f}%"></div><span class="val" style="left:{wa:.2f}%">{fmt(a)}</span>'
            f'<div class="bar n" style="width:{wb:.2f}%"></div><span class="val n" style="left:{wb:.2f}%">{fmt(b)}</span>'
            "</div></div>\n"
        )
    return (
        f'<h4 class="chart-title">{title}</h4><div class="chart"><div class="chart-plot">'
        f'<div class="chart-grid">{grid}</div>{th}\n{rows}</div></div>'
    )


lcp = lambda m: m["lcp"] / 1000  # noqa: E731
kb = lambda m: m["kb"] * 1024 / 1e6  # noqa: E731

lcp_chart = chart("Contenido principal visible (LCP), en segundos · menos es mejor", lcp, 3.0,
                  [0, 0.5, 1, 1.5, 2, 2.5, 3], "s", lambda v: f"{es(v)} s", (2.5, "Umbral Google 2,5 s"))
kb_chart = chart("Peso total transferido por página, en MB · menos es mejor", kb, 2.0,
                 [0, 0.5, 1, 1.5, 2], "MB", lambda v: f"{es(v, 2)} MB")

table_rows = ""
for key, name, label in ROWS:
    a, b = orig[key], new[key]
    saving = round(100 * (1 - b["kb"] / a["kb"]))
    table_rows += (
        f"<tr><th>{name} · {label}</th><td>{mb(a['kb'])} → <b>{mb(b['kb'])} MB</b></td>"
        f"<td>{a['requests']} → <b>{b['requests']}</b></td><td>{es(a['lcp'] / 1000)} → <b>{es(b['lcp'] / 1000)} s</b></td>"
        f"<td>{es(a['cls'], 2)} → <b>{es(b['cls'], 2)}</b></td><td><b>−{saving} %</b></td></tr>\n"
    )

mob = [k for k, _, l in ROWS if l == "móvil"]
lcp_ratio_mob = sum(orig[k]["lcp"] for k in mob) / sum(new[k]["lcp"] for k in mob)
avg_saving = sum(1 - new[k]["kb"] / orig[k]["kb"] for k, _, _ in ROWS) / len(ROWS)
max_saving = max(1 - new[k]["kb"] / orig[k]["kb"] for k, _, _ in ROWS)

CSS = open(os.path.join(HERE, "informe.css")).read()

cover = f"""<section class="page cover">
<div class="cover-top"><img class="cover-logo" src="assets/rgd-logo.png" alt="Retuerto Graphic Design"><div class="cover-meta">Informe técnico<br><b>Diciembre 2026</b></div></div>
<div class="cover-title">
  <p class="eyebrow">Auditoría web · Rendimiento · SEO · Seguridad</p>
  <h1>Informe de mejoras<br><span>Web Roka Creativa</span></h1>
  <p class="lead">Comparativa de la web optimizada frente a la versión original de rokacreativa.com: qué se ha mejorado, con qué resultados medidos y qué queda pendiente.</p>
</div>
<div class="cover-shots">
  <figure class="shot-desk"><div class="bar3"><i></i><i></i><i></i><span>rokacreativa.com</span></div><img src="assets/roka-home.jpg" alt="Página de inicio de la web optimizada"></figure>
  <figure class="shot-mob"><img src="assets/roka-mob.jpg" alt="Web optimizada en móvil"></figure>
</div>
<div class="cover-bottom">
  <div><small>Preparado para</small><img class="client-logo" src="assets/roka-logo-dark.png" alt="Roka Creativa"></div>
  <div><small>Preparado por</small><strong>Retuerto Graphic Design</strong><span>Ricardo Retuerto Barrera | Spain-Germany<br>0034 922 971 723 · 0049 30 31878629<br>retuertographicdesign.com</span></div>
</div>
<div class="cover-band"></div>
</section>
"""

p2 = page(2, f"""<p class="eyebrow">01 · Resumen ejecutivo</p>
<h2>Misma web, más rápida y más sólida</h2>
<p class="intro">El original ya era una web moderna y rápida en escritorio. La versión optimizada conserva su diseño y su contenido —comparados página a página en escritorio y en móvil— y mejora lo que quedaba por mejorar: <b>velocidad en móvil, peso de las imágenes, estabilidad al cargar, SEO técnico, accesibilidad y seguridad</b>.</p>
<div class="kpis">
  <div class="kpi"><b>{es(lcp_ratio_mob)}×</b><span>más rápida en móvil en mostrar el contenido principal (LCP)</span></div>
  <div class="kpi"><b>−{round(100 * avg_saving)} %</b><span>de peso medio por página<br>(hasta −{round(100 * max_saving)} %)</span></div>
  <div class="kpi"><b>0 px</b><span>de saltos al cargar las fotos (antes, hasta 6.238 px en /trabajos)</span></div>
  <div class="kpi"><b>0</b><span>incidencias de accesibilidad en la auditoría automática (axe)</span></div>
</div>
<div class="cols2">
  <div>
    <h3>Lo más relevante</h3>
    <ul class="ticks">
      <li>El contenido principal aparece en móvil en <b>0,6–1,1 s</b>, frente a 2,0–2,7 s del original.</li>
      <li>La home móvil pasa a cumplir el umbral de Google: <b>2,7 → 1,1 s</b>.</li>
      <li>Fotos en <b>AVIF/WebP</b>: las imágenes de la home pesan un 65 % menos.</li>
      <li>El visor de trabajos ya responde a las <b>flechas del teclado</b>.</li>
      <li>Canonical, migas de pan, catálogo de servicios y <b>llms.txt</b> para buscadores e IA.</li>
      <li>Cabeceras de seguridad: anti-clickjacking, nosniff, Referrer y Permissions-Policy.</li>
    </ul>
  </div>
  <div class="method">
    <h3>Metodología</h3>
    <p>Mediciones de laboratorio con Chromium, sin caché, el 2 de diciembre de 2026:</p>
    <ul>
      <li>Escritorio 1440×900 y móvil 390×844 con red 4G (150 ms, 10 Mbit/s) y CPU ×4 más lenta.</li>
      <li>Páginas: Inicio, Servicios, Trabajos y Casos de éxito.</li>
      <li>Tres pases por página; se muestra la mediana.</li>
    </ul>
    <p class="note">Datos orientativos de laboratorio, no métricas de visitas reales. La web optimizada se midió en un servidor de producción local; por eso no se compara el tiempo de respuesta del servidor (50–170 ms en el original).</p>
  </div>
</div>""")

p3 = page(3, f"""<p class="eyebrow">02 · Rendimiento</p>
<h2>Velocidad de carga</h2>
<p class="intro">El <b>LCP</b> mide cuánto tarda en verse el contenido principal. Google considera buena una experiencia con un LCP de 2,5 s o menos.</p>
<div class="legend"><span><i class="sw o"></i>Versión original</span><span><i class="sw n"></i>Web optimizada</span></div>
{lcp_chart}
{kb_chart}""")

p4 = page(4, f"""<p class="eyebrow">02 · Rendimiento</p>
<h2>Datos completos y qué se ha optimizado</h2>
<table class="data">
<thead><tr><th>Página</th><th>Peso</th><th>Peticiones</th><th>LCP</th><th>Estabilidad (CLS)</th><th>Ahorro</th></tr></thead>
<tbody>
{table_rows}</tbody></table>
<p class="tablenote">Original → web optimizada. Mediana de tres pases. Umbrales de Google: LCP ≤ 2,5 s y CLS ≤ 0,1.</p>
<div class="cards">
  <div class="card"><h3>Visible sin esperar al JS</h3><p>Hero y cabeceras animados con CSS; las apariciones solo ocultan lo que está bajo el primer pantallazo. Antes el logo y los títulos esperaban a que cargara React.</p></div>
  <div class="card"><h3>Imágenes AVIF/WebP</h3><p>AVIF un 42 % más ligero que WebP, tamaños para móvil y caché de un año. Imágenes de la home: 685 → 241 KB.</p></div>
  <div class="card"><h3>Sin saltos</h3><p>Cada una de las 102 fotos reserva su hueco exacto. Antes /trabajos crecía 2.308 px (escritorio) y 6.238 px (móvil) mientras cargaban.</p></div>
  <div class="card"><h3>Menos JavaScript</h3><p>Fuera la librería de animación <i>motion</i>, sustituida por CSS: JS propio 270 → 207 KB en la home.</p></div>
  <div class="card"><h3>Google Ads diferido</h3><p>El script de 166 KB se descarga cuando la página ya ha cargado. Las conversiones de formulario y teléfono se mantienen.</p></div>
  <div class="card"><h3>Tipografías</h3><p>Eliminada una fuente que se descargaba en todas las páginas sin usarse: 75 → 52 KB.</p></div>
</div>""")

p5 = page(5, """<p class="eyebrow">03 · SEO e inteligencia artificial</p>
<h2>Visibilidad en buscadores e IA</h2>
<table class="cmp"><thead><tr><th></th><th>Original</th><th>Web optimizada</th></tr></thead><tbody>
<tr><th>Canonical</th><td class="o">No</td><td class="n">En cada página</td></tr>
<tr><th>Título al compartir en redes</th><td class="o">El mismo en todas las páginas</td><td class="n">Específico por página</td></tr>
<tr><th>Datos estructurados</th><td class="o">LocalBusiness y WebSite</td><td class="n">Con horario, zona y redes; migas de pan; catálogo de 9 servicios</td></tr>
<tr><th>Título principal &lt;h1&gt;</th><td class="o">Falta en Casos de éxito</td><td class="n">Uno por página</td></tr>
<tr><th>Descripción de Casos de éxito</th><td class="o">Solo cita 2 clientes</td><td class="n">Cita los 11 casos</td></tr>
<tr><th>sitemap.xml</th><td class="o">Sin fecha de actualización</td><td class="n">Con fecha (lastModified)</td></tr>
<tr><th>llms.txt</th><td class="o">No existe</td><td class="n">Resumen de empresa, páginas y casos para IA</td></tr>
</tbody></table>
<p class="eyebrow mt">04 · Seguridad, privacidad y legal</p>
<h2>Cabeceras de seguridad y privacidad</h2>
<table class="cmp"><thead><tr><th></th><th>Original</th><th>Web optimizada</th></tr></thead><tbody>
<tr><th>HTTPS forzado (HSTS)</th><td class="o">Sí, sin subdominios</td><td class="n">Con subdominios y preload</td></tr>
<tr><th>Anti-clickjacking</th><td class="o">No</td><td class="n">X-Frame-Options: SAMEORIGIN</td></tr>
<tr><th>X-Content-Type-Options</th><td class="o">No</td><td class="n">nosniff</td></tr>
<tr><th>Referrer / Permissions-Policy</th><td class="o">No</td><td class="n">Sí; cámara, micrófono y ubicación desactivados</td></tr>
<tr><th>Cookies al entrar</th><td class="o">Ninguna</td><td class="n">Ninguna</td></tr>
<tr><th>Aviso de cookies</th><td class="o">Aceptar / Rechazar</td><td class="n">Se conserva igual</td></tr>
<tr><th>Formulario de contacto</th><td class="o">Validación en servidor</td><td class="n">Además, trampa antispam (honeypot)</td></tr>
</tbody></table>""")

p6 = page(6, """<p class="eyebrow">05 · Accesibilidad y mantenimiento</p>
<h2>Para todas las personas y fácil de mantener</h2>
<div class="cols2">
  <div><h3>Accesibilidad</h3><ul class="ticks">
    <li>0 incidencias en axe-core (WCAG 2.1 AA); el original tenía una en cada página.</li>
    <li>Un &lt;h1&gt; por página y jerarquía de encabezados correcta.</li>
    <li>Visor de trabajos manejable con las flechas del teclado.</li>
    <li>Todo el contenido visible sin JavaScript; respeta "reducir movimiento".</li></ul></div>
  <div><h3>Mantenimiento</h3><ul class="ticks">
    <li>Código versionado con lint, tipos y build automáticos.</li>
    <li>Trabajos (88), casos (11) y servicios (9) en ficheros de datos, separados del diseño.</li>
    <li>Diseño y contenido idénticos al original, comparados página a página.</li></ul></div>
</div>
<p class="eyebrow mt">06 · Próximos pasos</p>
<h2>Pendiente</h2>
<ol class="steps">
  <li><b>Formulario.</b> Configurar las claves de Resend en el hosting (RESEND_API_KEY, CONTACT_TO y CONTACT_FROM con dominio verificado).</li>
  <li><b>Publicación.</b> Desplegar en Vercel y apuntar rokacreativa.com; canonical, sitemap, llms.txt y datos estructurados ya usan el dominio.</li>
  <li><b>Consentimiento.</b> Decidir entre el modo avanzado de Google (actual, avisos sin cookies antes de aceptar) o el básico (nada hasta aceptar).</li>
  <li><b>CSP.</b> Añadir una política de seguridad de contenidos compatible con Google Ads y probarla tras el despliegue.</li>
  <li><b>Analítica de Vercel.</b> Reactivar Analytics / Speed Insights si se quieren conservar.</li>
  <li><b>Datos reales.</b> Revisar las Core Web Vitals de campo en Search Console tras publicar.</li>
</ol>
<div class="sign">
  <img src="assets/rgd-logo.png" alt="Retuerto Graphic Design">
  <div><strong>Ricardo Retuerto Barrera</strong><span>Retuerto Graphic Design | Spain-Germany</span><span>0034 922 971 723 · 0049 30 31878629 · retuertographicdesign.com</span></div>
</div>""")

html = f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Informe de mejoras · Web Roka Creativa · Retuerto Graphic Design</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<style>
{CSS}</style></head><body>
{cover}{p2}{p3}{p4}{p5}{p6}</body></html>
"""
open(os.path.join(HERE, "informe.html"), "w").write(html)
print("informe.html generado")
