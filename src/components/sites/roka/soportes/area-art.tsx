/**
 * Vistas orientativas (SVG) de cartón pluma, imantado, lona y póster, proporcionales a las
 * medidas. Estilo oscuro: caras en gris carbón, trazos claros y un diseño de ejemplo neutro.
 */

type Variant = "foam" | "magnet" | "banner" | "poster"

const C = {
  face: "#141414",
  edge: "#2a2a2a",
  stroke: "rgba(255,255,255,0.55)",
  soft: "rgba(255,255,255,0.18)",
  text: "#fafafa",
  muted: "#a3a3a3",
  shadow: "#ffffff",
}


const ratioOf = (width: number, height: number) => Math.max(0.15, Math.min(6, width / height))

/** Diseño de ejemplo dibujado dentro de la pieza. */
function PrintDesign({ x, y, width: w, height: h, variant }: { x: number; y: number; width: number; height: number; variant: Variant }) {
  const min = Math.min(w, h)

  if (variant === "foam") {
    const font = min * 0.12
    return (
      <g>
        <rect x={x + w * 0.08} y={y + h * 0.1} width={w * 0.12} height={h * 0.025} fill={C.text} />
        {["IDEAS", "CON", "FORMA."].map((t, i) => (
          <text
            key={t}
            x={x + w * 0.08}
            y={y + h * 0.32 + font * 1.15 * i}
            className="font-heading"
            fontSize={font}
            fontWeight="800"
            fill={i === 2 ? C.muted : C.text}
          >
            {t}
          </text>
        ))}
        <rect x={x + w * 0.08} y={y + h * 0.73} width={w * 0.84} height={h * 0.18} fill={C.soft} />
        <rect x={x + w * 0.68} y={y + h * 0.73} width={w * 0.24} height={h * 0.18} fill={C.text} />
      </g>
    )
  }

  if (variant === "magnet") {
    const font = min * 0.115
    return (
      <g>
        <rect x={x} y={y} width={w * 0.035} height={h} fill={C.text} />
        <text x={x + w * 0.09} y={y + h * 0.31} className="font-heading" fontSize={font} fontWeight="800" fill={C.text}>
          TU MARCA,
        </text>
        <text x={x + w * 0.09} y={y + h * 0.49} className="font-heading" fontSize={font} fontWeight="800" fill={C.text}>
          EN MARCHA.
        </text>
        <path
          d={`M${x + w * 0.7} ${y + h * 0.25}H${x + w * 0.88}V${y + h * 0.43}M${x + w * 0.88} ${y + h * 0.25}L${x + w * 0.7} ${y + h * 0.43}`}
          fill="none"
          stroke={C.muted}
          strokeWidth={min * 0.035}
        />
        <text x={x + w * 0.09} y={y + h * 0.84} className="font-heading" fontSize={min * 0.075} fontWeight="700" fill={C.muted}>
          TU LOGO
        </text>
      </g>
    )
  }

  if (variant === "banner") {
    const size = Math.min(w * 0.095, h * 0.21)
    return (
      <g>
        <rect x={x} y={y} width={w * 0.29} height={h} fill={C.text} />
        <text
          x={x + w * 0.145}
          y={y + h * 0.53}
          textAnchor="middle"
          className="font-heading"
          fontSize={Math.min(w * 0.04, h * 0.12)}
          fontWeight="800"
          fill={C.face}
        >
          TU MARCA
        </text>
        <text x={x + w * 0.35} y={y + h * 0.43} className="font-heading" fontSize={size} fontWeight="800" fill={C.text}>
          HAZTE
        </text>
        <text x={x + w * 0.35} y={y + h * 0.7} className="font-heading" fontSize={size} fontWeight="800" fill={C.muted}>
          VER.
        </text>
        <rect x={x + w * 0.35} y={y + h * 0.81} width={w * 0.48} height={h * 0.02} fill={C.muted} />
      </g>
    )
  }

  return (
    <g>
      <circle cx={x + w * 0.53} cy={y + h * 0.38} r={min * 0.33} fill={C.soft} />
      <path
        d={`M${x + w * 0.16} ${y + h * 0.56}Q${x + w * 0.5} ${y + h * 0.12} ${x + w * 0.85} ${y + h * 0.29}`}
        fill="none"
        stroke={C.text}
        strokeWidth={min * 0.055}
      />
      <text x={x + w * 0.09} y={y + h * 0.76} className="font-heading" fontSize={min * 0.12} fontWeight="800" fill={C.text}>
        DALE VIDA.
      </text>
      <rect x={x + w * 0.09} y={y + h * 0.84} width={w * 0.38} height={h * 0.012} fill={C.muted} />
    </g>
  )
}

const svgClass = "mx-auto h-auto w-full max-w-sm"

export function FoamArt({
  width = 50,
  height = 70,
  thickness = 5,
  gloss = false,
}: {
  width?: number
  height?: number
  thickness?: number
  gloss?: boolean
}) {
  const ratio = ratioOf(width, height)
  const w = Math.min(280, 290 * ratio)
  const h = w / ratio
  const x = (360 - w) / 2
  const y = (350 - h) / 2
  const edge = thickness === 10 ? 9 : 5
  return (
    <svg className={svgClass} viewBox="0 0 380 400" role="img" aria-label={`Vista orientativa de cartón pluma de ${thickness} mm con tu diseño`}>
      <ellipse cx="195" cy="360" rx="125" ry="12" fill={C.shadow} opacity=".06" />
      <g transform="translate(5 0) skewY(-3)">
        <path d={`M${x + w} ${y}l${edge} ${edge}v${h}l-${edge} -${edge}Z`} fill={C.edge} stroke={C.soft} />
        <path d={`M${x} ${y + h}l${edge} ${edge}h${w}l-${edge} -${edge}Z`} fill={C.edge} stroke={C.soft} />
        <rect x={x} y={y} width={w} height={h} rx="1" fill={C.face} stroke={C.stroke} />
        <PrintDesign x={x} y={y} width={w} height={h} variant="foam" />
        {gloss && (
          <path d={`M${x + w * 0.52} ${y}H${x + w * 0.75}L${x + w * 0.3} ${y + h}H${x + w * 0.12}Z`} fill="white" opacity=".1" />
        )}
      </g>
    </svg>
  )
}

export function MagnetArt({ width = 50, height = 30, gloss = false }: { width?: number; height?: number; gloss?: boolean }) {
  const ratio = ratioOf(width, height)
  const w = Math.min(290, 280 * ratio)
  const h = w / ratio
  const x = (360 - w) / 2
  const y = (340 - h) / 2
  const curl = Math.min(w, h) * 0.17
  return (
    <svg className={svgClass} viewBox="0 0 380 400" role="img" aria-label="Vista orientativa de lámina imantada impresa de 0,5 mm con tu diseño">
      <ellipse cx="195" cy="346" rx="130" ry="12" fill={C.shadow} opacity=".06" />
      <g transform="translate(6 5) skewY(-4)">
        <rect x={x + 3} y={y + 3} width={w} height={h} rx="3" fill={C.edge} />
        <path
          d={`M${x} ${y}H${x + w}V${y + h - curl}Q${x + w - curl} ${y + h - curl} ${x + w - curl} ${y + h}H${x}Z`}
          fill={C.face}
          stroke={C.stroke}
        />
        <PrintDesign x={x} y={y} width={w} height={h} variant="magnet" />
        <path
          d={`M${x + w - curl} ${y + h}Q${x + w - curl * 0.85} ${y + h - curl * 0.35} ${x + w} ${y + h - curl}Q${x + w - curl * 1.35} ${y + h - curl * 1.4} ${x + w - curl} ${y + h}Z`}
          fill="#3a3a3a"
          stroke={C.stroke}
          strokeWidth=".8"
        />
        {gloss && (
          <path d={`M${x + w * 0.5} ${y}H${x + w * 0.72}L${x + w * 0.28} ${y + h}H${x + w * 0.08}Z`} fill="white" opacity=".1" />
        )}
      </g>
    </svg>
  )
}

export function BannerArt({ width = 200, height = 100 }: { width?: number; height?: number }) {
  const ratio = ratioOf(width, height)
  const w = Math.min(300, 290 * ratio)
  const h = w / ratio
  const x = (370 - w) / 2
  const y = (340 - h) / 2
  const m = Math.min(w, h) * 0.06
  const grommets = [
    [x + m, y + m],
    [x + w / 2, y + m],
    [x + w - m, y + m],
    [x + m, y + h - m],
    [x + w / 2, y + h - m],
    [x + w - m, y + h - m],
  ]
  return (
    <svg className={svgClass} viewBox="0 0 380 400" role="img" aria-label="Vista orientativa de lona impresa con ollados y tu diseño">
      <ellipse cx="190" cy="345" rx="140" ry="12" fill={C.shadow} opacity=".06" />
      <g transform="translate(0 5) skewY(-3)">
        <rect x={x + 2} y={y + 3} width={w} height={h} rx="3" fill={C.edge} />
        <rect x={x} y={y} width={w} height={h} rx="3" fill={C.face} stroke={C.stroke} />
        <PrintDesign x={x} y={y} width={w} height={h} variant="banner" />
        <path
          d={`M${x + w * 0.32} ${y}Q${x + w * 0.4} ${y + h * 0.5} ${x + w * 0.3} ${y + h}`}
          fill="none"
          stroke="white"
          strokeWidth="8"
          opacity=".06"
        />
        {grommets.map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={Math.min(4, m * 0.55)} fill="#d4d4d4" stroke="#737373" strokeWidth="1.2" />
            <circle cx={cx} cy={cy} r={Math.min(2, m * 0.26)} fill={C.face} />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function PosterArt({ width = 50, height = 70 }: { width?: number; height?: number }) {
  const ratio = ratioOf(width, height)
  const w = Math.min(300, 290 * ratio)
  const h = w / ratio
  const x = (380 - w) / 2
  const y = (350 - h) / 2
  const fold = Math.min(w, h) * 0.11
  return (
    <svg className={svgClass} viewBox="0 0 380 400" role="img" aria-label="Vista orientativa de póster en papel con tu diseño">
      <ellipse cx="190" cy="350" rx="125" ry="10" fill={C.shadow} opacity=".05" />
      <g transform="rotate(-3 190 190)">
        <path
          d={`M${x} ${y}H${x + w}V${y + h - fold}L${x + w - fold} ${y + h}H${x}Z`}
          fill={C.face}
          stroke={C.stroke}
        />
        <PrintDesign x={x} y={y} width={w} height={h} variant="poster" />
        <path
          d={`M${x + w - fold} ${y + h}Q${x + w - fold * 0.65} ${y + h - fold * 0.65} ${x + w} ${y + h - fold}H${x + w - fold}Z`}
          fill="#2f2f2f"
          stroke={C.stroke}
          strokeWidth=".6"
        />
      </g>
    </svg>
  )
}
