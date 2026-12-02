/**
 * Cabecera de las páginas interiores (Servicios, Trabajos…). Animada en CSS para
 * que el título (LCP) se pinte sin esperar a la hidratación.
 */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
}) {
  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-16 pb-4">
      <div className="hero-in [--hero-t:0.6s] [--hero-y:24px]">
        <p className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-heading text-5xl font-bold tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</p>
      </div>
    </header>
  )
}
