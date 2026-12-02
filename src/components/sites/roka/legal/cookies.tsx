export function Cookies() {
  return (
    <>
      <h1 className="font-heading text-4xl font-bold tracking-tight">Política de cookies</h1>
      <div className="mt-8 space-y-6 text-muted-foreground [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground">
        <h2>Qué son las cookies</h2>
        <p>
          Pequeños archivos que el navegador guarda al visitar una web. Sirven para recordar preferencias o medir el uso del sitio.
        </p>
        <h2>Cookies que usamos</h2>
        <p>
          <strong className="text-foreground">Técnicas (siempre activas):</strong>
          {" guardamos tu elección sobre cookies en el almacenamiento local del navegador («roka-consent»). Sin esto el banner aparecería en cada visita."}
        </p>
        <p>
          <strong className="text-foreground">Publicidad — Google Ads (solo si aceptas):</strong>
          {" "}
          usamos la etiqueta de Google para medir si nuestras campañas funcionan (p. ej. saber que una visita llegó desde un anuncio). Google puede instalar cookies como «_gcl_au». Más información en la política de privacidad de Google.
        </p>
        <h2>Cómo cambiar tu elección</h2>
        <p>
          Si rechazaste o aceptaste y quieres cambiarlo, borra los datos de este sitio en tu navegador (Configuración → Privacidad → Borrar datos de sitios) y al recargar volverá a aparecer el banner. También puedes bloquear cookies de terceros desde la configuración de tu navegador.
        </p>
      </div>
    </>
  )
}
