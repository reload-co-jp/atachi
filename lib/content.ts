import fs from "node:fs"
import path from "node:path"
import { z } from "zod"
import {
  categorySchema,
  fieldPointSchema,
  guideSchema,
  historySchema,
  imageSchema,
  regionSchema,
  routeSchema,
  sourceSchema,
  spotSchema,
  type Source,
  type Spot,
} from "./schema"
import { checkIntegrity, type Content } from "./integrity"

const root = path.join(process.cwd(), "content")

const read = <T>(file: string, schema: z.ZodType<T>): T => {
  const json: unknown = JSON.parse(
    fs.readFileSync(path.join(root, file), "utf8")
  )
  const result = schema.safeParse(json)
  if (!result.success) {
    throw new Error(`content/${file}\n${z.prettifyError(result.error)}`)
  }
  return result.data
}

export const ARTICLE_SECTIONS = ["before", "location", "transition"] as const
export type ArticleSection = (typeof ARTICLE_SECTIONS)[number]

export const readArticle = (spot: Spot, section: ArticleSection): string =>
  fs.readFileSync(path.join(root, spot.article, `${section}.mdx`), "utf8")

/** 本文に置かれた写真のid */
export const photoIds = (mdx: string): string[] =>
  [...mdx.matchAll(/<Photo\s+id="([^"]+)"/g)].map((m) => m[1])

/** 本文中の <Cite ids="a b" /> から出典idを拾う */
export const citedSourceIds = (mdx: string): string[] =>
  [...mdx.matchAll(/<Cite\s+ids="([^"]+)"/g)].flatMap((m) =>
    m[1].trim().split(/\s+/)
  )

const load = (): Content => {
  const dirs = fs
    .readdirSync(path.join(root, "spots"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => `spots/${d.name}`)
    .sort()
  const spots = dirs.map((d) => read(`${d}/spot.json`, spotSchema))
  const content: Content = {
    spots,
    histories: dirs.flatMap((d) =>
      read(`${d}/histories.json`, z.array(historySchema))
    ),
    fieldPoints: dirs.flatMap((d) =>
      read(`${d}/field-points.json`, z.array(fieldPointSchema))
    ),
    regions: read("regions.json", z.array(regionSchema)),
    categories: read("categories.json", z.array(categorySchema)),
    routes: read("routes.json", z.array(routeSchema)),
    guides: read("guides.json", z.array(guideSchema)),
    sources: read("sources.json", z.array(sourceSchema)),
    images: read("images.json", z.array(imageSchema)),
    citations: Object.fromEntries(
      spots.map((s) => [
        s.id,
        ARTICLE_SECTIONS.flatMap((a) => citedSourceIds(readArticle(s, a))),
      ])
    ),
  }
  const problems = checkIntegrity(content)
  if (problems.length > 0) {
    throw new Error(`コンテンツの不整合:\n- ${problems.join("\n- ")}`)
  }
  return content
}

export const content = load()

const byId = <T extends { id: string }>(items: T[]) => {
  const map = new Map(items.map((i) => [i.id, i]))
  return (id: string): T => {
    const item = map.get(id)
    if (!item) throw new Error(`未定義のid: ${id}`)
    return item
  }
}

export const getSpot = byId(content.spots)
export const getHistory = byId(content.histories)
export const getFieldPoint = byId(content.fieldPoints)
export const getRegion = byId(content.regions)
export const getCategory = byId(content.categories)
export const getSource = byId(content.sources)
export const getImage = byId(content.images)

export const getSpots = () =>
  [...content.spots].sort(
    (a, b) => b.addedAt.localeCompare(a.addedAt) || a.slug.localeCompare(b.slug)
  )

export const spotsInCategory = (id: string) =>
  getSpots().filter((s) => s.categoryIds.includes(id))

/** 子地域に属する跡地も含める */
export const spotsInRegion = (id: string): Spot[] => {
  const ids = new Set([id])
  for (let size = 0; size !== ids.size;) {
    size = ids.size
    content.regions
      .filter((r) => r.parentRegionId && ids.has(r.parentRegionId))
      .forEach((r) => ids.add(r.id))
  }
  return getSpots().filter((s) => ids.has(s.regionId))
}

export const routesWithSpot = (id: string) =>
  content.routes.filter((r) => r.spotIds.includes(id))

export const guidesWithSpot = (id: string) =>
  content.guides.filter((g) => g.items.some((i) => i.spotId === id))

export const guidesInCategory = (id: string) =>
  content.guides.filter((g) => g.categoryIds.includes(id))

export type Reference = { source: Source; usedIn: string[] }

const SECTION_LABEL: Record<ArticleSection, string> = {
  before: "ここには何があったのか",
  location: "なぜここにあったのか",
  transition: "なぜ現在の姿になったのか",
}

/** 跡地ページの出典一覧。配列の順番が本文中の注番号になる */
export const getReferences = (spot: Spot): Reference[] => {
  const uses = new Map<string, Set<string>>()
  const add = (ids: string[], label: string) =>
    ids.forEach((id) => uses.set(id, (uses.get(id) ?? new Set()).add(label)))

  add(citedSourceIds(readArticle(spot, "before")), SECTION_LABEL.before)
  spot.historyIds
    .map(getHistory)
    .forEach((h) => add(h.sourceIds, `土地の変遷「${h.name}」`))
  add(citedSourceIds(readArticle(spot, "location")), SECTION_LABEL.location)
  add(citedSourceIds(readArticle(spot, "transition")), SECTION_LABEL.transition)
  spot.fieldPointIds
    .map(getFieldPoint)
    .forEach((p) => add(p.sourceIds, `現地「${p.name}」`))

  return [...uses].map(([id, labels]) => ({
    source: getSource(id),
    usedIn: [...labels],
  }))
}
