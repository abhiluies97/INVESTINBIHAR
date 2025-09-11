import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Invest in Bihar | Business Registration, Startup Opportunities & Investment Ideas in Bihar",
  description:
    "Invest in Bihar for business opportunities, startup registration, GST registration, ITR filing, trademark search. Expert Bihar investment consultant for BIADA land, government schemes & investment ideas in India.",
  keywords:
    "Invest in Bihar, Invest Bihar, Invest India, How to Make investment, Investment Idea In Bihar, Investment Idea, Investment Idea In India, Startup India, Startup Bihar, Startup Opportunity In Bihar, Startup Opportunity In India, BIADA Land In Bihar, Bihar business opportunities, startup registration Bihar, GST registration Bihar, ITR Filling, Trade mark Search, business consultant Bihar, government schemes Bihar, Bihar Investment Scheme, Process to established Business In Bihar, Bihar Investment Consultant, startup registration Bihar, Bihar industrial growth, investment in Bihar, Bihar economy, Bihar startup policy",
  authors: [{ name: "Invest in Bihar" }],
  creator: "Invest in Bihar",
  publisher: "Invest in Bihar",
  robots: "index, follow",
  openGraph: {
    title: "Invest in Bihar | Startup Registration & Business Consultant Services",
    description:
      "Premier Bihar investment consultant offering startup registration, GST registration, ITR filing, trademark search & BIADA land assistance. Discover investment opportunities in Bihar with government schemes support.",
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
    title: "Invest in Bihar | Business Registration & Investment Consultant",
    description:
      "Expert Bihar investment consultant for startup registration, GST registration, ITR filing & business opportunities. Get BIADA land assistance & government schemes guidance.",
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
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
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-51L80MMETR"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-51L80MMETR');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Invest in Bihar - Bihar Investment Consultant",
              url: "https://www.investinbihar.com",
              logo: "https://www.investinbihar.com/logo.png",
              description:
                "Premier Bihar investment consultant providing startup registration, GST registration, ITR filing, trademark search, BIADA land assistance and comprehensive business consultation services for investment opportunities in Bihar.",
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
                "Startup Registration Bihar",
                "GST Registration Bihar",
                "ITR Filing Services",
                "Trademark Search Bihar",
                "BIADA Land Bihar",
                "Business Consultant Bihar",
                "Government Schemes Bihar",
                "Bihar Investment Scheme",
                "Process to Establish Business In Bihar",
                "Startup Opportunity In Bihar",
                "Investment Ideas In Bihar",
                "Investment Ideas In India",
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
