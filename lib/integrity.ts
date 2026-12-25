import type {
  Category,
  FieldPoint,
  Guide,
  History,
  Region,
  Route,
  SiteImage,
  Source,
  Spot,
} from "./schema"

export type Content = {
  spots: Spot[]
  histories: History[]
  fieldPoints: FieldPoint[]
  regions: Region[]
  categories: Category[]
  routes: Route[]
  guides: Guide[]
  sources: Source[]
  images: SiteImage[]
  /** 跡地idごとの、本文から引用されている出典id */
  citations: Record<string, string[]>
}

/** スキーマでは表せない、データ間の参照の整合性を調べる */
export const checkIntegrity = (c: Content): string[] => {
  const problems: string[] = []
  const ids = (label: string, items: { id: string }[]) => {
    const set = new Set<string>()
    items.forEach(({ id }) => {
      if (set.has(id)) problems.push(`${label}のid「${id}」が重複`)
      set.add(id)
    })
    return set
  }
  const spots = ids("spot", c.spots)
  const histories = ids("history", c.histories)
  const points = ids("fieldPoint", c.fieldPoints)
  const regions = ids("region", c.regions)
  const categories = ids("category", c.categories)
  const sources = ids("source", c.sources)
  const images = ids("image", c.images)
  ids("route", c.routes)
  ids("guide", c.guides)

  const need = (set: Set<string>, id: string | null, where: string) => {
    if (id !== null && !set.has(id))
      problems.push(`${where} が未定義のid「${id}」を参照`)
  }
  /** 親が持つidの一覧と、子が持つspotIdが双方向で一致すること */
  const owned = (
    spot: Spot,
    label: string,
    listed: string[],
    items: { id: string; spotId: string }[]
  ) => {
    const actual = items.filter((i) => i.spotId === spot.id).map((i) => i.id)
    actual
      .filter((id) => !listed.includes(id))
      .forEach((id) =>
        problems.push(`spot「${spot.id}」の${label}に「${id}」がない`)
      )
    listed
      .filter((id) => !actual.includes(id))
      .forEach((id) =>
        problems.push(`spot「${spot.id}」の${label}「${id}」は別の跡地のもの`)
      )
  }

  const slugs = new Set<string>()
  c.spots.forEach((s) => {
    const at = `spot「${s.id}」`
    if (slugs.has(s.slug)) problems.push(`slug「${s.slug}」が重複`)
    slugs.add(s.slug)
    need(regions, s.regionId, at)
    s.categoryIds.forEach((id) => need(categories, id, at))
    need(images, s.mainImage, at)
    s.historyIds.forEach((id) => need(histories, id, at))
    s.fieldPointIds.forEach((id) => need(points, id, at))
    s.relatedSpots.forEach((r) => {
      need(spots, r.spotId, at)
      if (r.spotId === s.id) problems.push(`${at} が自分自身を関連跡地に指定`)
    })
    owned(s, "historyIds", s.historyIds, c.histories)
    owned(s, "fieldPointIds", s.fieldPointIds, c.fieldPoints)
    c.citations[s.id]?.forEach((id) => need(sources, id, `${at}の本文`))

    const starts = s.historyIds
      .map((id) => c.histories.find((h) => h.id === id)?.startYear)
      .filter((y): y is number => typeof y === "number")
    if (starts.some((y, i) => i > 0 && y < starts[i - 1]))
      problems.push(`${at} の historyIds が年代順ではない`)
  })
  c.histories.forEach((h) => {
    need(spots, h.spotId, `history「${h.id}」`)
    h.imageIds.forEach((id) => need(images, id, `history「${h.id}」`))
    h.sourceIds.forEach((id) => need(sources, id, `history「${h.id}」`))
  })
  c.fieldPoints.forEach((p) => {
    need(spots, p.spotId, `fieldPoint「${p.id}」`)
    p.imageIds.forEach((id) => need(images, id, `fieldPoint「${p.id}」`))
    p.sourceIds.forEach((id) => need(sources, id, `fieldPoint「${p.id}」`))
  })
  c.regions.forEach((r) => need(regions, r.parentRegionId, `region「${r.id}」`))
  c.images.forEach((i) => {
    need(spots, i.spotId, `image「${i.id}」`)
    need(histories, i.historyId, `image「${i.id}」`)
  })
  c.routes.forEach((r) => {
    r.spotIds.forEach((id) => need(spots, id, `route「${r.id}」`))
    if (r.legs.length !== r.spotIds.length)
      problems.push(`route「${r.id}」の legs と spotIds の数が違う`)
  })
  const guideSlugs = new Set<string>()
  c.guides.forEach((g) => {
    const at = `guide「${g.id}」`
    if (guideSlugs.has(g.slug)) problems.push(`guideのslug「${g.slug}」が重複`)
    guideSlugs.add(g.slug)
    g.categoryIds.forEach((id) => need(categories, id, at))
    g.items.forEach((i) => {
      need(spots, i.spotId, at)
      need(points, i.fieldPointId, at)
      const point = c.fieldPoints.find((p) => p.id === i.fieldPointId)
      if (point && point.spotId !== i.spotId)
        problems.push(`${at} の「${i.fieldPointId}」は別の跡地のもの`)
    })
    if (new Set(g.items.map((i) => i.spotId)).size !== g.items.length)
      problems.push(`${at} に同じ跡地が重複`)
  })
  return problems
}
