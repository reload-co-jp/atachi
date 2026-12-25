import { z } from "zod"

/** URLやidに使う文字列。公開後に変えないこと */
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const date = z.iso.date()
const year = z.number().int().min(1500).max(2100)
const latitude = z.number().min(20).max(46)
const longitude = z.number().min(122).max(154)

/** 情報の確からしさ。編集方針の4区分に対応する */
export const certaintySchema = z.enum([
  "confirmed",
  "supported",
  "hypothesis",
  "interpretation",
])

export const spotSchema = z.strictObject({
  id: slug,
  slug,
  /** 跡地としての名称 */
  name: z.string().min(1),
  currentName: z.string().min(1),
  formerName: z.string().min(1),
  address: z.string().min(1),
  latitude,
  longitude,
  description: z.string().min(1),
  /** 「かつて何があったか」への入口になる一文 */
  hook: z.string().min(1),
  /** 旧施設と現施設の敷地の対応関係 */
  extentNote: z.string().min(1),
  access: z.array(z.string().min(1)).min(1),
  currentUsage: z.string().min(1),
  formerUsages: z.array(z.string().min(1)).min(1),
  /** 旧施設が役目を終えた年 */
  turnedYear: year,
  regionId: slug,
  categoryIds: z.array(slug).min(1),
  /** 掲載できる写真がないときは null（空中写真で代替する） */
  mainImage: slug.nullable(),
  comparison: z.strictObject({
    layerIds: z
      .array(z.enum(["1936", "1945", "1961", "1974", "1979", "1984", "1987"]))
      .min(1),
    zoom: z.number().int().min(14).max(17),
    note: z.string().min(1),
  }),
  historyIds: z.array(slug).min(1),
  fieldPointIds: z.array(slug).min(1),
  relatedSpots: z
    .array(z.strictObject({ spotId: slug, reason: z.string().min(1) }))
    .min(1),
  questions: z.array(z.string().min(1)).min(1),
  /** 本文MDXを置くディレクトリ（content/ からの相対パス） */
  article: z.string().min(1),
  featured: z.boolean(),
  addedAt: date,
  updatedAt: date,
})

export const historySchema = z
  .strictObject({
    id: slug,
    spotId: slug,
    period: z.string().min(1),
    /** 年代が不明確なときは null にして period で表現する */
    startYear: year.nullable(),
    endYear: year.nullable(),
    name: z.string().min(1),
    usage: z.string().min(1),
    description: z.string().min(1),
    background: z.string().min(1),
    /** この時代が終わるきっかけ。現在の項目では null */
    turningPoint: z.string().min(1).nullable(),
    certainty: certaintySchema,
    imageIds: z.array(slug),
    sourceIds: z.array(slug).min(1),
  })
  .refine(
    (h) =>
      h.startYear === null || h.endYear === null || h.startYear <= h.endYear,
    "startYear は endYear 以前にしてください"
  )

export const fieldPointSchema = z.strictObject({
  id: slug,
  spotId: slug,
  name: z.string().min(1),
  description: z.string().min(1),
  latitude,
  longitude,
  /** 座標が施設・街区の代表点で、対象の正確な位置ではないとき true */
  approximate: z.boolean(),
  observationGuide: z.string().min(1),
  /** visible: 現地で見られる / record: 資料でしか確認できない */
  evidence: z.enum(["visible", "record"]),
  /** 編集部が現地で確認した日。未確認なら null */
  checkedAt: date.nullable(),
  imageIds: z.array(slug),
  sourceIds: z.array(slug).min(1),
})

export const regionSchema = z.strictObject({
  id: slug,
  slug,
  name: z.string().min(1),
  description: z.string().min(1),
  parentRegionId: slug.nullable(),
})

export const categorySchema = z.strictObject({
  id: slug,
  slug,
  name: z.string().min(1),
  description: z.string().min(1),
})

export const routeSchema = z.strictObject({
  id: slug,
  slug,
  name: z.string().min(1),
  regionLabel: z.string().min(1),
  description: z.string().min(1),
  spotIds: z.array(slug).min(2),
  /** spotIds と同じ順番の案内文 */
  legs: z.array(z.string().min(1)),
  transport: z.enum(["walk", "walk-and-rail"]),
  durationMinutes: z.number().int().positive(),
  distanceMeters: z.number().int().positive(),
  /** 距離・時間の算出方法 */
  measureNote: z.string().min(1),
  difficulty: z.enum(["easy", "normal", "hard"]),
})

/** 複数の跡地を一つの切り口でまとめた特集。事実は各跡地の記事にもとづく */
export const guideSchema = z.strictObject({
  id: slug,
  slug,
  /** 一覧やリンクに使う短い名称 */
  name: z.string().min(1),
  /** 見出しと title 要素に使う。末尾に件数が付く */
  title: z.string().min(1),
  description: z.string().min(1),
  lead: z.array(z.string().min(1)).min(1),
  /** 早見表の、items の keyFact を並べる列の見出し */
  keyFactLabel: z.string().min(1),
  /** この特集へのリンクを置くテーマ */
  categoryIds: z.array(slug).min(1),
  items: z
    .array(
      z.strictObject({
        spotId: slug,
        heading: z.string().min(1),
        /** 特集で扱う時代の名称。跡地の formerName と違うときだけ書く */
        formerName: z.string().min(1).optional(),
        keyFact: z.string().min(1),
        text: z.string().min(1),
        /** 見どころとして紹介する、その跡地の観察ポイント */
        fieldPointId: slug,
      })
    )
    .min(2),
  sections: z.array(
    z.strictObject({
      heading: z.string().min(1),
      certainty: certaintySchema,
      paragraphs: z.array(z.string().min(1)).min(1),
    })
  ),
  faqs: z.array(
    z.strictObject({ question: z.string().min(1), answer: z.string().min(1) })
  ),
  addedAt: date,
  updatedAt: date,
})

export const sourceSchema = z.strictObject({
  id: slug,
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.url().nullable(),
  publishedAt: z.string().nullable(),
  accessedAt: date,
  license: z.string().nullable(),
  type: z.enum([
    "public",
    "archive",
    "museum",
    "company",
    "academic",
    "press",
    "other",
  ]),
})

export const imageSchema = z.strictObject({
  id: slug,
  path: z.string().startsWith("/images/"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: z.string().min(1),
  caption: z.string().min(1),
  /** past: 過去の姿 / present: 現在の姿 */
  era: z.enum(["past", "present"]),
  takenAt: z.string().min(1),
  author: z.string().min(1),
  sourceUrl: z.url(),
  license: z.string().min(1),
  licenseUrl: z.url().nullable(),
  /** 元画像からの改変（縮小・トリミングなど） */
  modification: z.string().min(1),
  location: z.string().min(1),
  spotId: slug,
  historyId: slug.nullable(),
})

export type Spot = z.infer<typeof spotSchema>
export type History = z.infer<typeof historySchema>
export type FieldPoint = z.infer<typeof fieldPointSchema>
export type Region = z.infer<typeof regionSchema>
export type Category = z.infer<typeof categorySchema>
export type Route = z.infer<typeof routeSchema>
export type Guide = z.infer<typeof guideSchema>
export type Source = z.infer<typeof sourceSchema>
export type SiteImage = z.infer<typeof imageSchema>
export type Certainty = z.infer<typeof certaintySchema>
