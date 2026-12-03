import {
  ArrowUpRightIcon,
  CheckIcon,
  DownloadIcon,
  LayersIcon,
  Maximize2Icon,
  MousePointer2Icon,
  PlusIcon,
  RotateCwIcon,
  ScissorsIcon,
  UploadIcon,
} from "lucide-react"

/** Pegatina circular de ejemplo (sin marcas). */
function Sticker({ className, small = false }: { className?: string; small?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" className={className}>
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x="57" y="2" width="6" height="116" fill="#ff5a1f" transform={`rotate(${i * 22.5} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="47" fill="#fff" />
      <circle cx="60" cy="60" r="44" fill="#111" />
      <text x="60" y="57" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="21">
        GOOD
      </text>
      <text x="60" y="78" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="21">
        VIBES
      </text>
      {!small && (
        <text x="60" y="91" textAnchor="middle" fill="#ff5a1f" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="5.5">
          HECHO PARA DESTACAR
        </text>
      )}
    </svg>
  )
}

function Measure({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex flex-col gap-0.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[9px] text-muted-foreground">
      {label}
      <b className="text-xs font-semibold text-foreground">
        {value}
        <small className="ml-0.5 text-[8px] font-normal text-muted-foreground">cm</small>
      </b>
    </span>
  )
}

function Step({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-1.5 text-[10px]">
      <span className="rounded-full border border-white/10 px-1.5 text-[8px] text-muted-foreground">{n}</span>
      <b className="font-semibold">{title}</b>
    </div>
  )
}

/** Ilustración del estudio: ventana con una plancha de vinilo de ejemplo. */
export function ViniloMockup({ studioUrl }: { studioUrl: string }) {
  return (
    <figure
      className="relative mx-auto w-full max-w-xl"
      aria-label="Vista ilustrativa del estudio de vinilo: diseños con medidas reales organizados en un rollo de 60 centímetros"
    >
      <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-full sm:-inset-8 bg-white/[0.04] blur-3xl" />
      <a
        href={studioUrl}
        target="_blank"
        rel="noopener"
        aria-label="Abrir el estudio de vinilo"
        className="block overflow-hidden rounded-2xl border border-white/10 bg-[#141414] shadow-2xl shadow-black/60 transition-colors hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-3 py-2">
          <div className="flex gap-1" aria-hidden="true">
            <i className="size-2 rounded-full bg-white/20" />
            <i className="size-2 rounded-full bg-white/20" />
            <i className="size-2 rounded-full bg-white/20" />
          </div>
          <span className="flex-1 text-center font-heading text-[10px] tracking-[0.18em] text-muted-foreground">
            ESTUDIO DE <b className="text-foreground">VINILO</b> / ROKA CREATIVA
          </span>
          <ArrowUpRightIcon className="size-3.5 text-muted-foreground" />
        </div>
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-[10px]">
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 font-medium text-black">
            <LayersIcon className="size-3" /> Montar plancha
          </span>
          <small className="ml-auto text-[8px] tracking-widest text-muted-foreground">ONLINE</small>
        </div>
        <div className="grid grid-cols-[38%_1fr]">
          <div className="space-y-2.5 border-r border-white/10 p-2.5">
            <Step n="01" title="Tus diseños" />
            <div className="flex flex-col items-center gap-0.5 rounded-lg border border-dashed border-white/20 bg-white/[0.03] py-2 text-[9px]">
              <UploadIcon className="size-4" />
              <span>Sube tus archivos</span>
              <small className="text-[8px] text-muted-foreground">PNG · JPG · WebP</small>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-1.5">
              <span className="grid size-6 place-items-center rounded bg-white">
                <Sticker small className="size-5" />
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[9px] font-medium">pegatina.png</b>
                <small className="text-[8px] text-muted-foreground">6 copias</small>
              </div>
              <CheckIcon className="size-3 text-muted-foreground" />
            </div>
            <Step n="02" title="Tu plancha" />
            <div className="grid grid-cols-2 gap-1.5">
              <Measure label="Rollo" value="60" />
              <Measure label="Largo" value="100" />
            </div>
            <span className="flex items-center justify-center gap-1 rounded-full bg-white py-1 text-[8px] font-medium text-black">
              <Maximize2Icon className="size-2.5" /> Distribuir automáticamente
            </span>
            <Step n="03" title="Ajusta tu diseño" />
            <div className="grid grid-cols-2 gap-1.5">
              <Measure label="Ancho" value="20" />
              <Measure label="Alto" value="20" />
            </div>
          </div>
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center gap-2 px-2.5 py-2 text-[9px] text-muted-foreground">
              <b className="font-heading tracking-widest text-foreground">MI PLANCHA</b>
              <span>60 × 100 cm</span>
              <RotateCwIcon className="ml-auto size-3" />
              <PlusIcon className="size-3" />
            </div>
            <div className="flex-1 bg-[#0f0f0f] px-3 pt-4 pb-3">
              <div className="mb-0.5 flex justify-between text-[7px] text-muted-foreground" aria-hidden="true">
                {[0, 10, 20, 30, 40, 50, 60].map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </div>
              <div className="relative aspect-[3/4] w-full bg-white bg-[repeating-conic-gradient(#e6e6e6_0%_25%,#fff_0%_50%)] bg-[length:10px_10px]">
                <div className="absolute top-[4%] left-[4%] w-[44%]">
                  <Sticker />
                  <span className="absolute inset-0 rounded-full border border-dashed border-[#3b82f6]" aria-hidden="true" />
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded bg-[#3b82f6] px-1 text-[7px] whitespace-nowrap text-white">
                    20 × 20 cm
                  </span>
                </div>
                <Sticker small className="absolute top-[5%] right-[6%] w-[24%]" />
                <Sticker small className="absolute top-[24%] right-[6%] w-[24%]" />
                <div className="absolute top-[44%] left-[6%] -rotate-6 font-heading text-[22px] leading-[0.85] font-bold tracking-tighter text-[#111] sm:text-[28px]">
                  WILD
                  <br />
                  <span className="text-[#ff5a1f]">IDEAS.</span>
                </div>
                <div className="absolute top-[45%] right-[8%] flex w-[34%] flex-col gap-1">
                  <span className="rounded-full bg-[#111] py-1 text-center text-[8px] font-bold text-white">TU MARCA</span>
                  <span className="rounded-full border-2 border-[#111] py-1 text-center text-[8px] font-bold text-[#111]">
                    ABIERTO
                  </span>
                </div>
                <Sticker small className="absolute bottom-[5%] left-[6%] w-[20%]" />
                <Sticker small className="absolute bottom-[5%] left-[30%] w-[20%]" />
                <Sticker small className="absolute bottom-[5%] left-[54%] w-[20%]" />
                <MousePointer2Icon className="absolute right-[10%] bottom-[22%] size-6 fill-[#111] text-white" />
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-white/10 px-2.5 py-2 text-[9px]">
              <span className="flex items-center gap-1 text-muted-foreground">
                <CheckIcon className="size-3" /> Fondo transparente
              </span>
              <b className="flex items-center gap-1 rounded-full bg-white px-2 py-0.5 font-medium text-black">
                Exportar PNG <DownloadIcon className="size-3" />
              </b>
            </div>
          </div>
        </div>
      </a>
      <span
        aria-hidden="true"
        className="absolute -top-5 -right-2 hidden rotate-6 flex-col items-center rounded-2xl border border-white/10 bg-white px-4 py-2 text-black shadow-xl sm:flex"
      >
        <strong className="font-heading text-3xl leading-none font-bold tracking-tight">
          130<span className="ml-0.5 text-sm">cm</span>
        </strong>
        <small className="text-[8px] font-semibold tracking-widest">ROLLO MÁS ANCHO</small>
      </span>
      <span
        aria-hidden="true"
        className="absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#141414]/95 px-4 py-3 shadow-xl backdrop-blur sm:flex"
      >
        <span className="grid size-9 place-items-center rounded-full bg-white text-black">
          <ScissorsIcon className="size-4" />
        </span>
        <span className="leading-tight">
          <strong className="block text-sm font-semibold">Tu plancha. Lista.</strong>
          <small className="text-xs text-muted-foreground">PNG transparente · 150 ppp</small>
        </span>
      </span>
      <figcaption className="mt-10 text-center text-xs text-muted-foreground">
        Vista ilustrativa del estudio · Los diseños son de ejemplo
      </figcaption>
    </figure>
  )
}
