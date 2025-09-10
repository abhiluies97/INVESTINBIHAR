import "server-only"
import { createClient, type ClientConfig } from "@sanity/client"

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "a52o1st2"
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"
const apiVersion = "2025-01-01"
const token = process.env.SANITY_API_TOKEN

const config: ClientConfig = {
  projectId,
  dataset,
  apiVersion,
  // If a token is present (private reads), do not use the CDN
  useCdn: token ? false : true,
  token,
}

let _client: ReturnType<typeof createClient> | null = null
export const sanityClient = () => (_client ??= createClient(config))

export type LatestUpdate = {
  _id: string
  title?: string
  description?: string
  link?: string
  _createdAt?: string
}

export async function fetchLatestUpdates(): Promise<LatestUpdate[]> {
  const query = `
    *[_type == "latestUpdate"] | order(_createdAt desc) {
      _id,
      title,
      description,
      link,
      _createdAt
    }
  `
  return sanityClient().fetch<LatestUpdate[]>(query)
}

/*
Notes:
- This server-only client fetches on the server, so CORS is not required.
- If you later fetch from the browser, add http://localhost:3000 (and your prod domain)
  as CORS origins in Sanity → Project → API → CORS origins.
*/
