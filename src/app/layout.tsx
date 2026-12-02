import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google"
import Script from "next/script"

import { CookieBanner } from "@/components/sites/roka/cookie-banner"
import { Footer } from "@/components/sites/roka/footer"
import { GOOGLE_ADS_ID } from "@/components/sites/roka/gtag"
import { Navbar } from "@/components/sites/roka/navbar"
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Roka Creativa | Agencia de diseño, imprenta y desarrollo web en Tenerife Sur",
    template: "%s | Roka Creativa",
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    title: "Roka Creativa — Let's Rock Your Brand",
    description: "Agencia de diseño gráfico, imprenta, rotulación y desarrollo web en Tenerife Sur.",
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roka Creativa — Let's Rock Your Brand",
    description: "Agencia de diseño gráfico, imprenta, rotulación y desarrollo web en Tenerife Sur.",
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#negocio`,
    name: SITE_NAME,
    description:
      "Agencia de diseño gráfico, imprenta, cartelería, vinilos, rotulación y desarrollo web en Tenerife Sur.",
    image: `${SITE_URL}/opengraph-image.png`,
    logo: `${SITE_URL}/logo-white.png`,
    email: "info@rokacreativa.com",
    telephone: "+34605620857",
    url: SITE_URL,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Calle Tagara, 16 Local 7, Residencial Las Torres",
      addressLocality: "Adeje",
      addressRegion: "Santa Cruz de Tenerife",
      postalCode: "38670",
      addressCountry: "ES",
    },
    areaServed: { "@type": "AdministrativeArea", name: "Tenerife" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    sameAs: ["https://www.instagram.com/rokacreativa", "https://www.facebook.com/rokacreativa"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: ["ROKA Creativa", "rokacreativa"],
    url: `${SITE_URL}/`,
    inLanguage: "es-ES",
  },
]

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
gtag('set', 'url_passthrough', true);
gtag('set', 'ads_data_redaction', true);
gtag('config', '${GOOGLE_ADS_ID}');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        {children}
        <Footer />
        <CookieBanner />
      </body>
    </html>
  )
}
