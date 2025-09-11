import { fetchLatestUpdates } from "@/lib/sanity"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"
export const revalidate = 60

export const metadata = {
  title: "Latest Updates | Invest in Bihar",
  description: "Latest announcements and updates for Invest in Bihar sourced from Sanity CMS (a52o1st2 / production).",
}

export default async function TestPage() {
  let updates = []
  try {
    updates = await fetchLatestUpdates()
  } catch (error) {
    console.error("Failed to fetch updates:", error)
    // Return empty array to show empty state instead of crashing
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-pretty text-3xl font-semibold tracking-tight md:text-4xl">Latest Updates</h1>
        <p className="mt-2 text-muted-foreground">
          Live data from Sanity CMS (Project ID: a52o1st2, Dataset: production).
        </p>
      </header>

      {updates.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {updates.map((item) => (
            <li key={item._id}>
              <UpdateCard
                title={item.title}
                description={item.description}
                link={item.link}
                createdAt={item._createdAt}
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

function UpdateCard(props: {
  title?: string
  description?: string
  link?: string
  createdAt?: string
}) {
  const { title, description, link, createdAt } = props
  const isClickable = Boolean(link)

  return (
    <Card className={cn("h-full transition-all", isClickable && "hover:-translate-y-0.5 hover:shadow-lg")}>
      <CardHeader>
        <CardTitle className="line-clamp-2 text-balance">{title ?? "Untitled update"}</CardTitle>
        {createdAt ? <CardDescription>{new Date(createdAt).toLocaleDateString()}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        <p className="text-pretty text-sm text-muted-foreground">{description ?? "No description provided."}</p>
      </CardContent>
      <CardFooter className="mt-auto">
        {link ? (
          <Button asChild size="sm">
            <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title ?? "update"} link`}>
              Open link
            </a>
          </Button>
        ) : (
          <Button size="sm" variant="secondary" disabled>
            No link available
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

function EmptyState() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>No updates found</CardTitle>
        <CardDescription>Create some latestUpdate documents in Sanity to see them here.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-5 text-sm text-muted-foreground">
          <li>Type: latestUpdate</li>
          <li>Fields: title (string), description (text), link (url/string)</li>
        </ul>
      </CardContent>
    </Card>
  )
}
