import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Invest in Bihar | Business, Startup & Industrial Opportunities in Bihar",
  description:
    "Invest in Bihar for endless opportunities in business, startups, agriculture, IT, and industries. Explore Bihar's growth, policies, and investment support.",
  keywords:
    "Invest in Bihar, Bihar business opportunities, startup in Bihar, industries in Bihar, Bihar industrial growth, investment in Bihar, Bihar economy, Bihar startup policy",
  authors: [{ name: "Invest in Bihar" }],
  creator: "Invest in Bihar",
  publisher: "Invest in Bihar",
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: "Invest in Bihar | Business & Industrial Opportunities",
    description:
      "Discover why Bihar is India's next investment hub. Agriculture, IT, manufacturing & startups – all supported by government policies.",
    type: "website",
    url: "https://www.investinbihar.com",
    siteName: "Invest in Bihar",
    locale: "en_IN",
    images: [
      {
        url: "/cityscape-twilight.png",
        width: 1200,
        height: 630,
        alt: "Bihar Investment Opportunities - Modern Cityscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invest in Bihar | Business & Industrial Opportunities",
    description:
      "Discover why Bihar is India's next investment hub. Agriculture, IT, manufacturing & startups – all supported by government policies.",
    images: ["/cityscape-twilight.png"],
    creator: "@InvestInBihar",
  },
  alternates: {
    canonical: "https://www.investinbihar.com",
  },
  other: {
    "geo.region": "IN-BR",
    "geo.placename": "Bihar, India",
    "geo.position": "25.0961;85.3131",
    ICBM: "25.0961, 85.3131",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#1e40af" />
        <meta name="msapplication-TileColor" content="#1e40af" />
        <link rel="canonical" href="https://www.investinbihar.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Invest in Bihar",
              url: "https://www.investinbihar.com",
              logo: "https://www.investinbihar.com/logo.png",
              description:
                "Bihar's premier investment facilitation platform connecting investors with opportunities in agriculture, IT, manufacturing, and startups.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Patna",
                addressRegion: "Bihar",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-XXXXXXXXXX",
                contactType: "Customer Service",
                email: "Abhishekkumar82673@gmail.com",
              },
              sameAs: [
                "https://www.facebook.com/investinbihar",
                "https://www.linkedin.com/company/investinbihar",
                "https://www.instagram.com/investinbihar",
              ],
              areaServed: {
                "@type": "State",
                name: "Bihar",
                containedInPlace: {
                  "@type": "Country",
                  name: "India",
                },
              },
              knowsAbout: [
                "Bihar Investment Opportunities",
                "Startup Ecosystem Bihar",
                "Industrial Development Bihar",
                "Agriculture Investment Bihar",
                "IT Sector Bihar",
              ],
            }),
          }}
        />
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
