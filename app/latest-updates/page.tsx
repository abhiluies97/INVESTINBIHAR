import type { Metadata } from "next"
import Link from "next/link"
import { fetchLatestUpdates } from "@/lib/sanity"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const dynamic = "force-dynamic"
// Revalidate ISR every minute
export const revalidate = 60

export const metadata: Metadata = {
  title: "Latest Updates | Invest in Bihar",
  description:
    "Stay informed with Bihar's latest investment updates, policies, and announcements from Invest in Bihar.",
  alternates: { canonical: "/latest-updates" },
  openGraph: {
    title: "Latest Updates | Invest in Bihar",
    description:
      "Stay informed with Bihar's latest investment updates, policies, and announcements from Invest in Bihar.",
    type: "website",
    url: "https://www.investinbihar.com/latest-updates",
  },
}

// Normalize possibly scheme-less URLs coming from CMS
function normalizeUrl(url?: string) {
  if (!url) return undefined
  if (/^https?:\/\//i.test(url)) return url
  return `https://${url}`
}

export default async function LatestUpdatesPage() {
  let updates = []
  try {
    updates = await fetchLatestUpdates()
  } catch (error) {
    console.error("Failed to fetch updates:", error)
    // Return empty array to show empty state instead of crashing
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8">
        <h1 className="text-pretty text-3xl font-semibold tracking-tight md:text-4xl">Latest Updates</h1>
        <p className="mt-2 text-muted-foreground">News, policy changes, and investment announcements from Bihar.</p>
      </header>

      {updates.length === 0 ? (
        <div className="rounded-lg border p-8 text-center text-muted-foreground">
          No updates available yet. Please check back soon.
        </div>
      ) : (
        <section aria-label="Latest updates list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {updates.map((item) => {
            const href = normalizeUrl(item.link)
            return (
              <Card key={item._id} className="flex h-full flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="text-balance text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <p className="text-pretty leading-relaxed">{item.description || "No description provided."}</p>
                </CardContent>
                <CardFooter className="mt-auto">
                  {href ? (
                    <Button asChild className="w-full">
                      <Link href={href} target="_blank" rel="noopener noreferrer">
                        Read more
                      </Link>
                    </Button>
                  ) : (
                    <Button disabled variant="secondary" className="w-full">
                      Link unavailable
                    </Button>
                  )}
                </CardFooter>
              </Card>
            )
          })}
        </section>
      )}
    </main>
  )
}
