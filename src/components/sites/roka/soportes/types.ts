/** Tipos de la sección de soportes publicitarios. Importes en céntimos. */

export type PageMeta = { title: string; description: string }

export type FlagTier = { min: number; complete: number; fabric: number }

export type FlagSize = {
  id: string
  width: number
  height: number
  /** Altura aproximada con soporte, en cm. */
  mounted: number
  /** Precios para 1 unidad. */
  complete: number
  fabric: number
  tiers?: FlagTier[]
}

export type FlagProduct = { slug: string; name: string; line: string; sizes: FlagSize[] }

export type RollupProduct = {
  slug: string
  name: string
  width: number
  height: number
  /** Precio por unidad en cada tramo de `ROLLUP_TIERS`. */
  prices: number[]
}

export type PhotocallProduct = {
  slug: string
  name: string
  size: string
  modules: string
  width: number
  height: number
  /** Precio por unidad; null = a presupuestar. */
  unit: number | null
}

export type TentProduct = { slug: string; name: string; size: string; unit: number }

export type AreaKind = "foam" | "magnet" | "banner" | "poster"

/** Datos de la tarjeta de un modelo en su colección. */
export type ModelCard = { detail: string; description: string; image: string; alt: string }

type ModelBase = {
  slug: string
  name: string
  /** Colección a la que pertenece. */
  collection: string
  meta: PageMeta
  card: ModelCard
}

export type SupportModel = ModelBase &
  (
    | { kind: "flag"; product: FlagProduct }
    | { kind: "rollup"; product: RollupProduct }
    | { kind: "photocall"; product: PhotocallProduct }
    | { kind: "tent"; product: TentProduct }
    | { kind: "area"; area: AreaKind }
  )

/** Página propia de una colección (banderas, roll-ups, photocalls y carpas). */
export type CollectionPage = {
  title: string
  em: string
  intro: string
  meta: PageMeta
  /** Slugs de los modelos, en orden. */
  models: string[]
}

export type SupportCollection = {
  slug: string
  name: string
  detail: string
  description: string
  image: string
  alt: string
  /** Sin página propia: la tarjeta enlaza directamente con la calculadora de este modelo. */
  model?: string
  page?: CollectionPage
}
