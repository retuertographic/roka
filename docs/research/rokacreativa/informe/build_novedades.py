"""Genera informe-novedades.html (A4): situación actual, mejoras y novedades de la web de Roka Creativa.

Uso: python3 docs/research/rokacreativa/informe/build_novedades.py
Datos: ../metricas/original.json (rokacreativa.com), publicada.json (web nueva publicada),
novedades.json (páginas nuevas) y axe-*.json. PDF: imprimir con Chromium (A4, sin márgenes, con fondos).
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
MET = os.path.join(HERE, "..", "metricas")


def load(name):
    return json.load(open(os.path.join(MET, name)))


orig = load("original.json")
pub = load("publicada.json")
nov = load("novedades.json")
axe_nov = load("axe-novedades.json")

PAGES = [("/", "Inicio"), ("/servicios", "Servicios"), ("/trabajos", "Trabajos"), ("/casos-de-exito", "Casos de éxito")]
PROFILES = [("desktop", "escritorio"), ("mobile", "móvil")]
# La web publicada (GitHub Pages) usa rutas con barra final.
ROWS = [(f"{p} · {pr}", f"{p if p == '/' else p + '/'} · {pr}", name, label) for p, name in PAGES for pr, label in PROFILES]

NEW_PAGES = [
    ("/rotulacion/", "Rotulación y publicidad"),
    ("/imprenta/", "Imprenta"),
    ("/imprenta/flyers/", "Imprenta · Flyers"),
    ("/soportes-publicitarios/", "Soportes publicitarios"),
    ("/soportes-publicitarios/vela/", "Soportes · Bandera vela"),
    ("/vinilo-por-metros/", "Vinilo por metros"),
]

FOOT = "Retuerto Graphic Design · Ricardo Retuerto Barrera | Spain-Germany | 0034 922 971 723 · 0049 30 31878629 · retuertographicdesign.com"
HEAD = '<header class="ph"><img src="assets/rgd-logo.png" alt="Retuerto Graphic Design"><span>Situación, mejoras y novedades · Web Roka Creativa</span></header>'


def es(x, d=1):
    return f"{x:,.{d}f}".replace(",", "X").replace(".", ",").replace("X", ".")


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
    for ko, kp, name, label in ROWS:
        a, b = metric(orig[ko]), metric(pub[kp])
        wa, wb = 100 * min(a, maxv) / maxv, 100 * min(b, maxv) / maxv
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
kbm = lambda m: m["kb"] * 1024 / 1e6  # noqa: E731

lcp_chart = chart("Contenido principal visible (LCP), en segundos · menos es mejor", lcp, 3.0,
                  [0, 0.5, 1, 1.5, 2, 2.5, 3], "s", lambda v: f"{es(v)} s", (2.5, "Umbral Google 2,5 s"))
kb_chart = chart("Peso total transferido por página, en MB · menos es mejor", kbm, 2.0,
                 [0, 0.5, 1, 1.5, 2], "MB", lambda v: f"{es(v, 2)} MB")

table_rows = ""
for ko, kp, name, label in ROWS:
    a, b = orig[ko], pub[kp]
    saving = round(100 * (1 - b["kb"] / a["kb"]))
    sv = f"−{saving} %" if saving > 0 else f"+{-saving} %"
    table_rows += (
        f"<tr><th>{name} · {label}</th><td>{mb(a['kb'])} → <b>{mb(b['kb'])} MB</b></td>"
        f"<td>{a['requests']} → <b>{b['requests']}</b></td><td>{es(a['lcp'] / 1000)} → <b>{es(b['lcp'] / 1000)} s</b></td>"
        f"<td>{es(a['cls'], 2)} → <b>{es(b['cls'], 2)}</b></td><td><b>{sv}</b></td></tr>\n"
    )

new_rows = ""
for path, name in NEW_PAGES:
    d, m = nov[f"{path} · desktop"], nov[f"{path} · mobile"]
    issues = sum(v["n"] for v in axe_nov.get(path, []))
    new_rows += (
        f"<tr><th>{name}</th><td>{es(d['lcp'] / 1000)} s</td><td><b>{es(m['lcp'] / 1000)} s</b></td>"
        f"<td>{mb(d['kb'])} MB</td><td>{mb(m['kb'])} MB</td><td>{es(max(d['cls'], m['cls']), 2)}</td><td>{issues}</td></tr>\n"
    )

mob = [(ko, kp) for ko, kp, _, l in ROWS if l == "móvil"]
lcp_ratio_mob = sum(orig[ko]["lcp"] for ko, _ in mob) / sum(pub[kp]["lcp"] for _, kp in mob)
avg_saving = sum(1 - pub[kp]["kb"] / orig[ko]["kb"] for ko, kp, _, _ in ROWS) / len(ROWS)
worst_new_mob = max(nov[f"{p} · mobile"]["lcp"] for p, _ in NEW_PAGES) / 1000
pub_mob_lcp = [pub[kp]["lcp"] / 1000 for _, kp in mob]
orig_mob_lcp = [orig[ko]["lcp"] / 1000 for ko, _ in mob]

CSS = open(os.path.join(HERE, "informe.css")).read() + open(os.path.join(HERE, "informe-novedades.css")).read()

S1, S2, S3 = "Situación actual", "Mejoras", "Novedades"


def cmp3(rows):
    body = "".join(
        f'<tr><th>{t}</th><td class="s1">{a}</td><td class="s2">{b}</td><td class="s3">{c}</td></tr>\n' for t, a, b, c in rows
    )
    return (
        '<table class="cmp3"><thead><tr><th></th>'
        f'<th class="s1"><i>1</i>{S1}<small>rokacreativa.com hoy</small></th>'
        f'<th class="s2"><i>2</i>{S2}<small>Lo mismo, hecho mejor</small></th>'
        f'<th class="s3"><i>3</i>{S3}<small>Lo que no existía</small></th>'
        f"</tr></thead><tbody>\n{body}</tbody></table>"
    )


def shot(src, url, caption, cls=""):
    return (
        f'<figure class="nshot {cls}"><div class="bar3"><i></i><i></i><i></i><span>{url}</span></div>'
        f'<img src="assets/{src}" alt="{caption}"><figcaption>{caption}</figcaption></figure>'
    )


cover = """<section class="page cover">
<div class="cover-top"><img class="cover-logo" src="assets/rgd-logo.png" alt="Retuerto Graphic Design"><div class="cover-meta">Informe técnico y de producto<br><b>Diciembre 2026</b></div></div>
<div class="cover-title">
  <p class="eyebrow">Situación actual · Mejoras · Novedades</p>
  <h1>De la web actual<br><span>a la nueva Roka Creativa</span></h1>
  <p class="lead">Tres estados en un mismo informe: cómo está hoy rokacreativa.com, qué se ha mejorado sobre lo que ya existía y qué secciones, herramientas y servicios nuevos se han incorporado.</p>
</div>
<div class="cover-states"><div class="st s1"><i>1</i><b>Situación actual</b><span>rokacreativa.com</span></div><div class="arrow">→</div><div class="st s2"><i>2</i><b>Mejoras</b><span>rendimiento, SEO, accesibilidad</span></div><div class="arrow">→</div><div class="st s3"><i>3</i><b>Novedades</b><span>imprenta, soportes, vinilo y más</span></div></div>
<div class="cover-shots nov">
  <figure class="shot-desk"><div class="bar3"><i></i><i></i><i></i><span>roka.retuertographicdesign.com/imprenta</span></div><img src="assets/nov-imprenta.jpg" alt="Nueva sección de imprenta"></figure>
  <figure class="shot-mob"><img src="assets/nov-m-soportes.jpg" alt="Soportes publicitarios en móvil"></figure>
</div>
<div class="cover-bottom">
  <div><small>Preparado para</small><img class="client-logo" src="assets/roka-logo-dark.png" alt="Roka Creativa"></div>
  <div><small>Preparado por</small><strong>Retuerto Graphic Design</strong><span>Ricardo Retuerto Barrera | Spain-Germany<br>0034 922 971 723 · 0049 30 31878629<br>retuertographicdesign.com</span></div>
</div>
<div class="cover-band"></div>
</section>
"""

p2 = page(2, f"""<p class="eyebrow">01 · Resumen ejecutivo</p>
<h2>Tres estados de una misma web</h2>
<p class="intro">La web actual de Roka Creativa es moderna y cuida el diseño, pero funciona como un escaparate: enseña trabajos y pide contacto. La nueva versión <b>mantiene su imagen y contenido</b>, la hace más rápida y sólida, y la convierte en una <b>herramienta de venta</b>, con precios orientativos, pedidos guiados y un estudio online de vinilo.</p>
<div class="states3">
  <div class="sc s1"><p class="sh"><i>1</i>Situación actual</p><ul>
    <li>7 páginas: inicio, servicios, trabajos, casos y legales.</li>
    <li>Rápida en escritorio; en móvil el contenido tarda 2,0–2,7 s.</li>
    <li>Las fotos del portfolio hacen saltar la página al cargar.</li>
    <li>Servicios explicados en ventanas emergentes, sin página propia.</li>
    <li>Ningún precio: todo pasa por «pide presupuesto».</li></ul></div>
  <div class="sc s2"><p class="sh"><i>2</i>Mejoras</p><ul>
    <li>Contenido principal en móvil en {es(min(pub_mob_lcp))}–{es(max(pub_mob_lcp))} s.</li>
    <li>Peso medio por página −{round(100 * avg_saving)} %; sin saltos al cargar.</li>
    <li>SEO técnico completo: canonical, datos estructurados, llms.txt.</li>
    <li>0 incidencias de accesibilidad (axe-core).</li>
    <li>Visor con teclado, menos JavaScript, Google Ads diferido.</li></ul></div>
  <div class="sc s3"><p class="sh"><i>3</i>Novedades</p><ul>
    <li>5 secciones nuevas y 33 páginas más (de 7 a 40).</li>
    <li>Calculadoras de precio para 7 productos de imprenta y 17 soportes.</li>
    <li>Pedido directo por WhatsApp o email con el resumen ya escrito.</li>
    <li>Estudio online «Vinilo por metros» para montar la plancha.</li>
    <li>Portfolio con filtros por categoría y «Mostrar más».</li></ul></div>
</div>
<div class="kpis">
  <div class="kpi"><b>{es(lcp_ratio_mob)}×</b><span>más rápida en móvil en mostrar el contenido principal</span></div>
  <div class="kpi"><b>−{round(100 * avg_saving)} %</b><span>de peso medio en las páginas que ya existían</span></div>
  <div class="kpi k3"><b>7 → 40</b><span>páginas, con 24 calculadoras de precio</span></div>
  <div class="kpi k3"><b>0</b><span>incidencias de accesibilidad, también en las páginas nuevas</span></div>
</div>
<p class="note">Mediciones de laboratorio con Chromium el 2 y el 3 de diciembre de 2026: escritorio 1440×900 y móvil 390×844 con red 4G (150 ms, 10 Mbit/s) y CPU ×4 más lenta; mediana de tres pases. La web nueva se midió publicada en roka.retuertographicdesign.com (GitHub Pages) y la actual en rokacreativa.com (Vercel).</p>""")

p3 = page(3, f"""<p class="eyebrow">02 · Comparativa en tres estados</p>
<h2>Técnica: velocidad, buscadores y accesibilidad</h2>
{cmp3([
    ("Velocidad en móvil (LCP)", f"{es(min(orig_mob_lcp))}–{es(max(orig_mob_lcp))} s; la home suspende el umbral de Google (2,5 s)", f"{es(min(pub_mob_lcp))}–{es(max(pub_mob_lcp))} s en todas las páginas", f"Las páginas nuevas, igual de rápidas: como mucho {es(worst_new_mob)} s"),
    ("Peso por página", "0,74–1,65 MB", f"−{round(100 * avg_saving)} % de media", "Imágenes nuevas en WebP a su tamaño exacto"),
    ("Estabilidad al cargar", "/trabajos crece hasta 6.238 px mientras cargan las fotos", "0 px: cada foto reserva su hueco", "Rejillas nuevas con proporción fija, sin saltos"),
    ("Contenido sin JavaScript", "Logo y titulares invisibles hasta que carga React", "Visibles al instante (animación CSS)", "Calculadoras con precios ya visibles en el HTML"),
    ("Imágenes", "JPEG/PNG originales", "AVIF/WebP con tamaños para móvil", "31 fotos de producto nuevas, genéricas y sin marcas"),
    ("SEO técnico", "Sin canonical; mismo título en redes en todas las páginas", "Canonical, Open Graph y &lt;h1&gt; por página", "Fichas de producto y servicio con datos estructurados"),
    ("Datos estructurados", "LocalBusiness y WebSite", "Horario, zona, redes, migas de pan, 9 servicios", "Product/Offer, Service y preguntas frecuentes (FAQPage)"),
    ("sitemap.xml y llms.txt", "Sitemap de 4 URL sin fecha; sin llms.txt", "Sitemap con fechas; llms.txt para IA", "Sitemap de 37 URL; llms.txt con las 5 secciones nuevas"),
    ("Accesibilidad (axe-core)", "1 incidencia en cada página", "0 incidencias", "0 incidencias en las 10 páginas nuevas auditadas"),
    ("Teclado", "Visor de trabajos sin flechas", "Visor con ← →", "Filtros y opciones con estado accesible (aria-pressed)"),
])}""")

p4 = page(4, f"""<p class="eyebrow">02 · Comparativa en tres estados</p>
<h2>Negocio: servicios, precios y pedidos</h2>
{cmp3([
    ("Servicios", "9 servicios en ventanas emergentes de una sola página", "Mismo contenido; enlace a cada página propia", "Páginas completas de Rotulación y publicidad y Diseño gráfico"),
    ("Imprenta", "Mencionada como servicio", "Ficha con enlace directo", "Catálogo de 7 productos con calculadora: flyers, dípticos, trípticos, tarjetas, pulseras y abanicos"),
    ("Soportes publicitarios", "Mencionados como servicio", "—", "8 colecciones y 17 modelos: banderas, roll-ups, photocalls, carpas, cartón pluma, imantados, lonas y pósters"),
    ("Precios", "Ninguno", "—", "Total y precio unitario en vivo, sin IGIC, con tabla por cantidades"),
    ("Pedido", "Formulario genérico de contacto", "Formulario con antispam", "Botones «Pedir por WhatsApp» y «Pedir por email» con el pedido ya redactado"),
    ("Vinilo impreso", "—", "—", "Estudio online: subir diseños, medidas en cm, rollos de 60/100/130 cm, distribución automática y exportación a 150 ppp"),
    ("Portfolio", "88 trabajos en una página larga por categorías", "Sin saltos y con visor por teclado", "Filtros por categoría con contador, 12 trabajos y «Mostrar más»"),
    ("Navegación", "Inicio, Servicios, Trabajos, Casos, Contacto", "Menús con nombre accesible", "Menú desplegable «Servicios» con las 5 secciones nuevas; pie de página actualizado"),
    ("Publicación", "Vercel, rokacreativa.com", "Versión de servidor con cabeceras de seguridad", "Vista previa pública en roka.retuertographicdesign.com con HTTPS y despliegue automático"),
])}
<p class="tablenote mt2">«—» indica que en ese estado no hay cambio respecto al anterior.</p>""")

p5 = page(5, f"""<p class="eyebrow">03 · Rendimiento de las páginas existentes</p>
<h2>Velocidad de carga: actual frente a nueva</h2>
<p class="intro">El <b>LCP</b> mide cuánto tarda en verse el contenido principal; Google considera buena una experiencia con un LCP de 2,5 s o menos. Las dos webs se midieron publicadas, cada una en su alojamiento.</p>
<div class="legend"><span><i class="sw o"></i>Situación actual (rokacreativa.com)</span><span><i class="sw n"></i>Web nueva publicada</span></div>
{lcp_chart}
{kb_chart}""")

p6 = page(6, f"""<p class="eyebrow">03 · Rendimiento</p>
<h2>Datos completos y páginas nuevas</h2>
<table class="data">
<thead><tr><th>Página existente</th><th>Peso</th><th>Peticiones</th><th>LCP</th><th>Estabilidad (CLS)</th><th>Ahorro</th></tr></thead>
<tbody>
{table_rows}</tbody></table>
<p class="tablenote">Situación actual → web nueva publicada. Mediana de tres pases. Umbrales de Google: LCP ≤ 2,5 s y CLS ≤ 0,1.</p>
<table class="data nov">
<thead><tr><th>Página nueva</th><th>LCP escritorio</th><th>LCP móvil</th><th>Peso escritorio</th><th>Peso móvil</th><th>CLS</th><th>Incid. axe</th></tr></thead>
<tbody>
{new_rows}</tbody></table>
<p class="tablenote">Las páginas nuevas cumplen los umbrales de Google con margen, incluidas las calculadoras.</p>
<div class="cards">
  <div class="card"><h3>Visible sin esperar</h3><p>Cabeceras y hero con animación CSS; el contenido no depende de que cargue React.</p></div>
  <div class="card"><h3>Imágenes a medida</h3><p>Cada foto se sirve al ancho que pide la pantalla, con su hueco reservado para que nada salte.</p></div>
  <div class="card"><h3>Menos JavaScript</h3><p>Fuera la librería de animación; Google Ads se descarga cuando la página ya ha cargado.</p></div>
</div>""")

p7 = page(7, f"""<p class="eyebrow">04 · Novedades</p>
<h2>Nuevas secciones de servicio y venta</h2>
<div class="shots2">
  {shot("nov-rotulacion.jpg", "/rotulacion", "<b>Rotulación y publicidad.</b> Vehículos, escaparates, fachadas, lonas y señalética, con proceso, preguntas frecuentes y trabajos reales.")}
  {shot("nov-flyers.jpg", "/imprenta/flyers", "<b>Imprenta con calculadora.</b> Formato, caras, cantidad y diseño; total en vivo sin IGIC y pedido por WhatsApp o email.")}
  {shot("nov-soportes.jpg", "/soportes-publicitarios", "<b>Soportes publicitarios.</b> 8 colecciones con precio «desde», fotos de producto nuevas y acceso a cada modelo.")}
  {shot("nov-vela.jpg", "/soportes-publicitarios/vela", "<b>Configurador de soportes.</b> Tamaño, conjunto o solo tela, base, cantidad y comparativa de medidas.")}
</div>
<div class="callout"><b>Cómo llega un pedido.</b> Al pulsar «Pedir por WhatsApp», el cliente envía un mensaje ya redactado: <span class="msg">Hola Roka Creativa, me interesan Flyers. Cantidad: 500 unidades. Opciones: A6 · 10,5 × 14,8 cm · 1 cara. Total: 50,00 € (sin IGIC). Diseño: tengo mi diseño listo para imprimir. Recogida en vuestro taller de Adeje o entrega a convenir.</span></div>""")

p8 = page(8, f"""<p class="eyebrow">04 · Novedades</p>
<h2>Herramientas y navegación</h2>
<div class="shots2">
  {shot("nov-vinilo.jpg", "/vinilo-por-metros", "<b>Vinilo por metros.</b> Página de presentación con anchos de rollo, pasos, materiales, preguntas frecuentes y pedido guiado.")}
  {shot("nov-estudio.jpg", "/estudio-vinilo", "<b>Estudio de vinilo online.</b> Sube diseños, da medidas en cm, elige rollo de 60, 100 o 130 cm, distribuye y exporta a 150 ppp.")}
  {shot("nov-trabajos.jpg", "/trabajos", "<b>Portfolio con filtros.</b> «Todos» y 12 categorías con contador; muestra 12 trabajos y carga más con un botón.")}
  {shot("nov-nav.jpg", "/", "<b>Menú Servicios.</b> Desplegable con las cinco secciones nuevas en escritorio y en el menú móvil.")}
</div>
<div class="cols3 mt">
  <div><h3>Imágenes sin marcas</h3><p>31 fotos de producto creadas para la web: gráficos abstractos sobre fondo oscuro, sin textos ni logotipos de terceros.</p></div>
  <div><h3>Sin carrito</h3><p>Los pedidos se confirman por WhatsApp o email: no hay pagos online ni gastos de envío que mantener.</p></div>
  <div><h3>Mismo estilo</h3><p>Todo se ha integrado en el diseño oscuro de Roka Creativa, con su tipografía y componentes.</p></div>
</div>""")

p9 = page(9, """<p class="eyebrow">05 · Seguridad y próximos pasos</p>
<h2>Antes de publicar en rokacreativa.com</h2>
<p class="intro">La versión de servidor incluye cabeceras de seguridad (HSTS con subdominios, anti-clickjacking, nosniff, Referrer y Permissions-Policy). <b>GitHub Pages no permite cabeceras propias</b>: la vista previa actual sirve HTTPS, pero esas cabeceras solo se aplicarán al desplegar en Vercel u otro hosting con servidor.</p>
<ol class="steps">
  <li><b>Revisar precios.</b> Las tarifas de imprenta y soportes son orientativas y sin IGIC; hay que ajustarlas a las de Roka. Dípticos y photocalls de 3×4, 3×5 y 3×6 aparecen como «A presupuestar».</li>
  <li><b>Confirmar textos.</b> Dirección del taller en las preguntas frecuentes («Calle Tagara, 16, Adeje») y la oferta de preparar archivos sin fondo en vinilo por metros.</li>
  <li><b>Publicar en el dominio.</b> Desplegar la versión de servidor (Vercel) y apuntar rokacreativa.com; canonical, sitemap y datos estructurados ya usan ese dominio.</li>
  <li><b>Formulario.</b> Configurar Resend (RESEND_API_KEY, CONTACT_TO y CONTACT_FROM). En la vista previa estática el formulario abre el correo del visitante.</li>
  <li><b>Consentimiento y CSP.</b> Decidir el modo de consentimiento de Google y añadir una política de seguridad de contenidos compatible con Google Ads.</li>
  <li><b>Datos reales.</b> Tras publicar, revisar Core Web Vitals de campo en Search Console y las conversiones de WhatsApp y email.</li>
</ol>
<div class="sign">
  <img src="assets/rgd-logo.png" alt="Retuerto Graphic Design">
  <div><strong>Ricardo Retuerto Barrera</strong><span>Retuerto Graphic Design | Spain-Germany</span><span>0034 922 971 723 · 0049 30 31878629 · retuertographicdesign.com</span></div>
</div>""")

html = f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Situación, mejoras y novedades · Web Roka Creativa · Retuerto Graphic Design</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<style>
{CSS}</style></head><body>
{cover}{p2}{p3}{p4}{p5}{p6}{p7}{p8}{p9}</body></html>
"""
open(os.path.join(HERE, "informe-novedades.html"), "w").write(html)
print("informe-novedades.html generado")
