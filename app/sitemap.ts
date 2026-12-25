import type { MetadataRoute } from "next"
import { content } from "@/lib/content"
import { SITE } from "@/lib/site"

export const dynamic = "force-static"

const sitemap = (): MetadataRoute.Sitemap =>
  [
    ...[
      "/",
      "/spots/",
      "/map/",
      "/themes/",
      "/regions/",
      "/routes/",
      "/guides/",
      "/about/",
      "/privacy/",
    ],
    ...content.categories.map((c) => `/themes/${c.slug}/`),
    ...content.regions.map((r) => `/regions/${r.slug}/`),
    ...content.routes.map((r) => `/routes/${r.slug}/`),
  ]
    .map((p): MetadataRoute.Sitemap[number] => ({ url: SITE.url + p }))
    .concat(
      content.guides.map((g) => ({
        url: `${SITE.url}/guides/${g.slug}/`,
        lastModified: g.updatedAt,
      })),
      content.spots.map((s) => ({
        url: `${SITE.url}/spots/${s.slug}/`,
        lastModified: s.updatedAt,
      }))
    )

export default sitemap
