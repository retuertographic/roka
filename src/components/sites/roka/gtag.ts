export const GOOGLE_ADS_ID = "AW-18347301251"

type Gtag = (...args: unknown[]) => void

export function gtag(...args: unknown[]) {
  ;(window as unknown as { gtag?: Gtag }).gtag?.(...args)
}

export const CONVERSIONS = {
  contacto: `${GOOGLE_ADS_ID}/jKMXCK6swtYcEIOz1qxE`,
  telefono: `${GOOGLE_ADS_ID}/IL9ZCMugldkcEIOz1qxE`,
}
