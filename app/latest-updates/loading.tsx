export default function LoadingLatestUpdates() {
  return (
    <main
      className="mx-auto max-w-6xl px-4 py-12"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading latest updates"
    >
      <p className="sr-only">Loading latest updates…</p>

      <div className="mb-8">
        {/* Page title skeleton */}
        <div className="h-7 w-64 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-4 w-96 max-w-full animate-pulse rounded bg-muted" />
      </div>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Latest updates loading cards">
        {Array.from({ length: 6 }).map((_, i) => (
          <article key={i} className="rounded-lg border p-4" aria-label={`Loading update ${i + 1}`}>
            {/* Card title skeleton */}
            <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
            {/* Description lines */}
            <div className="mt-3 h-3 w-full animate-pulse rounded bg-muted" />
            <div className="mt-2 h-3 w-5/6 animate-pulse rounded bg-muted" />
            {/* Button skeleton */}
            <div className="mt-6 h-9 w-full animate-pulse rounded bg-muted" />
          </article>
        ))}
      </section>
    </main>
  )
}
